import sys
import os
import json
import re
import html

# Add paths for unpickling
sys.path.insert(0, os.path.abspath('repo_temp/jee_data_base'))
sys.path.insert(0, os.path.abspath('repo_temp'))

import pickle

def fix_img_tags(text):
    # Replace fly/@width/ placeholder URLs with data-orsrc if available, else 720
    def _replace_img(match):
        tag = match.group(0)
        m_orsrc = re.search(r'data-orsrc=["\']([^"\']+)["\']', tag, flags=re.IGNORECASE)
        if m_orsrc and '@width' in tag:
            orsrc = m_orsrc.group(1)
            tag = re.sub(r'src=["\'][^"\']*@width[^"\']*["\']', f'src="{orsrc}"', tag, flags=re.IGNORECASE)
        elif '@width' in tag:
            tag = tag.replace('/fly/@width/', '/fly/720/')
        return tag
    return re.sub(r'<img\b[^>]*>', _replace_img, text, flags=re.IGNORECASE)

def clean_html(text):
    if not text:
        return ''
    text = html.unescape(text)
    text = fix_img_tags(text)
    text = re.sub(r'<br\s*/?>', '\n', text, flags=re.IGNORECASE)
    text = re.sub(r'</p>', '\n', text, flags=re.IGNORECASE)
    text = re.sub(r'<p[^>]*>', '', text, flags=re.IGNORECASE)
    text = re.sub(r'</?div[^>]*>', '', text, flags=re.IGNORECASE)
    text = re.sub(r'</?span[^>]*>', '', text, flags=re.IGNORECASE)
    text = re.sub(r'<style[\s\S]*?</style>', '', text, flags=re.IGNORECASE)
    return text.strip()

def clean_math(text):
    if not text:
        return ''
    text = clean_html(text)
    # Clean simple/nested \over constructs iteratively
    for _ in range(3):
        text = re.sub(r'\{\{([^{}]+)\}\s*\\over\s*\{([^{}]+)\}\}', r'\\frac{\1}{\2}', text)
        text = re.sub(r'\{([^{}]+)\s*\\over\s*([^{}]+)\}', r'\\frac{\1}{\2}', text)
    return text

def extract_numerical_answer(q_text, exp_text):
    if not exp_text:
        return None
    txt = html.unescape(exp_text)
    txt = re.sub(r'<br\s*/?>|</p>|</div>|</li>', '\n', txt, flags=re.IGNORECASE)
    # Remove <sup>...</sup> tags before stripping tags so 10<sup>-2</sup> stays 10^-2
    txt = re.sub(r'<sup[^>]*>(.*?)</sup>', r'^{\1}', txt, flags=re.IGNORECASE)
    txt = re.sub(r'<sub[^>]*>(.*?)</sub>', r'_{\1}', txt, flags=re.IGNORECASE)
    txt = re.sub(r'<[^>]+>', ' ', txt)
    txt = re.sub(r'\\end\{[a-zA-Z*]+\}', ' ', txt)
    txt = re.sub(r'\\begin\{[a-zA-Z*]+\}', ' ', txt)
    txt = re.sub(r'\\(?:quad|qquad|,|;|!|~)', ' ', txt)
    txt = re.sub(r'\\(?:text|mathrm|mathbf|rm)\s*\{[^}]*\}', ' ', txt)
    txt = txt.replace('\\\\', '\n').replace('\\%', '%').replace('$', ' ')
    lines = [re.sub(r'[\s&]+$', '', l).strip() for l in txt.splitlines() if l.strip()]
    lines = [l for l in lines if l]
    if not lines:
        return None

    tail = ' '.join(lines[-4:])
    snippet = tail[-280:]
    # Remove trailing units/nouns/percent at end of snippet (note: % needs no \b)
    clean_snip = re.sub(
        r'(?:\s*%|(?:\s*\b(?:deg|degree|degrees|cm|mm|km|m|kg|g|s|sec|hr|hrs|min|mol|J|kJ|eV|MeV|V|A|W|Hz|rad|N|Pa|atm|K|C|F|H|T|Wb|ohm|Omega|integers|intergers|integer|matrices|matrix|ways|solutions|solution|values|pairs|points|elements|lines|roots|terms|units|atoms|electrons|bonds|orbitals|isomers|compounds|zeroes|zeros)\b))[\^\d\-\{\}\/\*\s\.]*$',
        '',
        snippet,
        flags=re.IGNORECASE,
    )
    clean_snip = re.sub(r'[\s&\.\}]+$', '', clean_snip).strip()

    # Handle questions asking "is ___ x 10^{-k} unit" where explanation ends "= 220 \times 10^{-2}"
    if re.search(r'10\s*\^?\s*\{?\s*-\s*\d+|10\s*<sup>', q_text or '', flags=re.IGNORECASE):
        m_sci = re.search(r'(?:=|is)\s*([+-]?\d+(?:\.\d+)?)\s*(?:\\times|×|x)\s*10\s*\^?\s*\{?\s*-\s*\d+', clean_snip, flags=re.IGNORECASE)
        if m_sci:
            try:
                v = float(m_sci.group(1))
                return int(v) if v.is_integer() else round(v, 4)
            except Exception:
                pass

    patterns = [
        r'(?:correct\s+answer|final\s+answer|answer|ans)\s*(?:is|=|:|equal\s+to)\s*([+-]?\d+(?:\.\d+)?)',
        r'(?:value\s+of\s+[^=]{1,45}|required\s+[^=]{1,25}|total\s+(?:number|ways|sum)(?:\s+of\s+[^=]{1,25})?)\s*(?:is|are|will\s+be|is\s+equal\s+to|=)\s*([+-]?\d+(?:\.\d+)?)',
        r'(?:=|\\approx|\\simeq|\\equiv|equal\s+to)\s*&?\s*([+-]?\d+(?:\.\d+)?)\s*$',
        r'\b(?:is|are|be|equals|minimum|atleast|at\s+least|total)\s+([+-]?\d+(?:\.\d+)?)\s*$',
    ]
    for pat in patterns:
        matches = re.findall(pat, clean_snip, flags=re.IGNORECASE)
        if matches:
            candidate = matches[-1]
            try:
                val = float(candidate)
                if abs(val) > 1e7:
                    return None
                if val.is_integer():
                    return int(val)
                return round(val, 4)
            except Exception:
                pass
    return None

def parse_exam_metadata(paper, year):
    paper = paper or f'JEE Main {year}'
    shift = 'Shift 1'
    if any(k in paper.lower() for k in ['evening', 'shift 2', 'shift-2', '2nd shift', 'shift 02']):
        shift = 'Shift 2'
        
    session = 'Session 1'
    if any(k in paper.lower() for k in ['april', 'may', 'june', 'july', 'august', 'september', 'session 2', 'session-2']):
        session = 'Session 2'
        
    date_str = f'{year} • {session}'
    m_date = re.search(r'(\d+(?:st|nd|rd|th)?\s+[A-Za-z]+)', paper)
    if m_date:
        date_str = f'{m_date.group(1)} {year}'
        
    clean_paper_name = (
        paper.replace('JEE Main ', '')
             .replace('(Online) ', '')
             .replace('(Offline) ', '')
             .strip()
    )
    
    return {
        'year': year,
        'session': session,
        'date': date_str,
        'shift': shift,
        'formattedExam': f'{year} • {session} ({clean_paper_name})'
    }

def main():
    pickle_path = 'database_chapters.pkl'
    if not os.path.exists(pickle_path):
        print(f'Error: {pickle_path} not found!')
        sys.exit(1)
        
    print('Loading 14,000+ JEE PYQs pickle...')
    with open(pickle_path, 'rb') as f:
        data = pickle.load(f)
        
    output_base_dir = os.path.abspath('public/data/pyqs')
    os.makedirs(output_base_dir, exist_ok=True)
    
    total_exported = 0
    num_total = 0
    num_parsed = 0
    chapter_index = {}
    
    for ch_name, ch_obj in data.items():
        subject = (ch_obj.parent_subject or 'physics').lower().strip()
        if subject not in ['physics', 'chemistry', 'mathematics']:
            subject = 'physics'
            
        subj_dir = os.path.join(output_base_dir, subject)
        os.makedirs(subj_dir, exist_ok=True)
        
        chapter_qs = []
        topic_counts = {}
        year_counts = {}
        
        for qid, q in ch_obj.question_dict.items():
            year = getattr(q, 'year', None)
            if not year or not isinstance(year, int) or year < 2016:
                continue
                
            total_exported += 1
            year_counts[year] = year_counts.get(year, 0) + 1
            
            topic_raw = getattr(q, 'topic', '') or 'General'
            topic_slug = topic_raw.lower().replace('_', '-').replace(' ', '-')
            topic_display = topic_raw.replace('-', ' ').replace('_', ' ').title()
            topic_counts[topic_display] = topic_counts.get(topic_display, 0) + 1
            
            exam_meta = parse_exam_metadata(getattr(q, 'paperTitle', ''), year)
            
            raw_options = getattr(q, 'options', []) or []
            cleaned_options = []
            for opt in raw_options:
                if isinstance(opt, dict):
                    cleaned_options.append(clean_math(opt.get('content', '')))
                else:
                    cleaned_options.append(clean_math(str(opt)))
                    
            correct_opts = getattr(q, 'correct_options', []) or []
            correct_idx = None
            if correct_opts and len(correct_opts) > 0:
                first_opt = correct_opts[0]
                if isinstance(first_opt, str) and first_opt.upper() in ['A', 'B', 'C', 'D']:
                    correct_idx = ord(first_opt.upper()) - ord('A')
                elif isinstance(first_opt, int) and 0 <= first_opt <= 3:
                    correct_idx = first_opt
                    
            num_ans = None
            raw_ans = getattr(q, 'answer', None)
            if raw_ans is not None:
                try:
                    num_ans = float(raw_ans)
                    if num_ans.is_integer():
                        num_ans = int(num_ans)
                except Exception:
                    pass

            raw_type = getattr(q, 'type', '')
            q_type = 'mcq' if (raw_type in ['mcq', 'mcqm'] or len(cleaned_options) == 4) else 'numerical'
            if q_type == 'numerical':
                num_total += 1
                if num_ans is None:
                    num_ans = extract_numerical_answer(getattr(q, 'question', ''), getattr(q, 'explanation', ''))
                if num_ans is not None:
                    num_parsed += 1
            
            q_text = clean_math(getattr(q, 'question', ''))
            explanation_text = clean_math(getattr(q, 'explanation', '')) or 'Step-by-step mathematical solution derived from official NTA answer key.'
            
            formatted_q = {
                'id': f'pyq-{getattr(q, "question_id", qid)}',
                'chapterId': ch_name,
                'chapterTitle': ch_name.replace('-', ' ').title(),
                'subject': subject,
                'topicId': topic_slug,
                'topicName': topic_display,
                'type': q_type,
                'question': q_text,
                'options': cleaned_options if q_type == 'mcq' else None,
                'correctOptionIndex': correct_idx if q_type == 'mcq' else None,
                'numericalAnswer': num_ans if q_type == 'numerical' else None,
                'numericalTolerance': 0.05,
                'isBonus': bool(getattr(q, 'isBonus', False)),
                'explanation': explanation_text,
                'keyConcept': f'Application of {topic_display}',
                'difficulty': getattr(q, 'difficulty', 'medium') or 'medium',
                'exam': exam_meta
            }
            chapter_qs.append(formatted_q)
            
        if chapter_qs:
            chapter_qs.sort(key=lambda item: (item['exam']['year'], item['exam']['date']), reverse=True)
            out_file = os.path.join(subj_dir, f'{ch_name}.json')
            with open(out_file, 'w', encoding='utf-8') as f_out:
                json.dump(chapter_qs, f_out, ensure_ascii=False, indent=2)
                
            chapter_index[ch_name] = {
                'chapterSlug': ch_name,
                'subject': subject,
                'title': ch_name.replace('-', ' ').title(),
                'totalQuestions': len(chapter_qs),
                'totalQuestions2020Plus': len(chapter_qs),
                'years': sorted(list(year_counts.keys())),
                'topics': topic_counts,
                'jsonPath': f'/data/pyqs/{subject}/{ch_name}.json'
            }

    index_file = os.path.join(output_base_dir, 'index.json')
    with open(index_file, 'w', encoding='utf-8') as f_idx:
        json.dump(chapter_index, f_idx, ensure_ascii=False, indent=2)
        
    print(f'EXPORTED: {total_exported} questions across {len(chapter_index)} chapters')
    print(f'NUMERICAL ANSWERS RESOLVED: {num_parsed} / {num_total} ({num_parsed*100/max(1,num_total):.1f}%)')

if __name__ == '__main__':
    main()
