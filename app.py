import os
from flask import Flask, render_template, request, jsonify

base_dir = os.path.abspath(os.path.dirname(__file__))
app = Flask(__name__,
            template_folder=os.path.join(base_dir, 'templates'),
            static_folder=os.path.join(base_dir, 'static'))

# ── Data ─────────────────────────────────────────────────────────────────────

education_data = [
    {
        'degree': 'B.Tech – Artificial Intelligence & Data Science',
        'school': 'Adhi College of Engineering and Technology',
        'location': 'Chennai, India',
        'period': '2023 – Present',
        'gpa': '8.05 / 10',
        'year': '3rd Year',
        'highlights': [
            'Specializing in Machine Learning, Deep Learning & Data Engineering',
            'Active in Smart India Hackathon — Team Captain (2×)',
            'Published research in AI/ML domains',
        ],
        'icon': 'graduation-cap',
        'gradient': 'var(--grad-primary)',
    },
    {
        'degree': 'Higher Secondary (HSC)',
        'school': 'Bharathidhasanar Matriculation Higher Secondary School',
        'location': 'Arakkonam, India',
        'period': '2021 – 2023',
        'gpa': '60 %',
        'year': 'Completed',
        'highlights': [
            'Science stream with Computer Science focus',
        ],
        'icon': 'book-open',
        'gradient': 'var(--grad-green)',
    },
]

achievements = [
    {'icon': 'trophy',   'label': 'SIH',            'value': '2× Team Captain','color': 'var(--blue)'},
    {'icon': 'award',    'label': 'Oracle',         'value': 'AI Foundations', 'color': 'var(--green)'},
    {'icon': 'bar-chart','label': 'Tata',           'value': 'Data Visualisation','color': 'var(--primary)'},
]

skills = [
    {'name': 'Python',             'category': 'Programming', 'level': 95, 'iconName': 'file-code-2',   'color': '#3776ab'},
    {'name': 'Java',               'category': 'Programming', 'level': 90, 'iconName': 'coffee',        'color': '#f97316'},
    {'name': 'C Programming',      'category': 'Programming', 'level': 88, 'iconName': 'braces',        'color': '#60a5fa'},
    {'name': 'SQL',                'category': 'Database',    'level': 85, 'iconName': 'database',      'color': '#22d3ee'},
    {'name': 'Machine Learning',   'category': 'AI & Data',   'level': 88, 'iconName': 'brain-circuit', 'color': '#c084fc'},
    {'name': 'JavaScript',         'category': 'Frontend',    'level': 80, 'iconName': 'code-2',        'color': '#facc15'},
    {'name': 'AWS',                'category': 'Cloud',       'level': 45, 'iconName': 'cloud',         'color': '#22c55e'},
    {'name': 'Git & GitHub',       'category': 'Tools',       'level': 85, 'iconName': 'git-branch',    'color': '#fb7185'},
    {'name': 'Data Visualisation', 'category': 'Analytics',   'level': 88, 'iconName': 'pie-chart',     'color': '#2dd4bf'},
]

projects_data = [
    {
        'title': 'Premium Coffee Shop App',
        'description': 'A modern web interface for a coffee shop featuring a dynamic menu, responsive layout, and beautiful dark-themed aesthetics.',
        'image': 'images/coffee_app.png',
        'badge': 'New Project',
        'category': 'Fullstack',
        'tags': ['HTML', 'CSS', 'JavaScript'],
        'github': 'https://github.com/kirushna-coder/cofee--app.git',
        'demo': '#',
    },
    {
        'title': 'Newspapers Web App',
        'description': 'A responsive newspaper website with a clean layout for browsing articles, categories, and trending news with an elegant reading experience.',
        'image': 'images/newspaper.png',
        'badge': 'Web Design',
        'category': 'Fullstack',
        'tags': ['HTML', 'CSS'],
        'github': 'https://github.com/kirushna-coder/NEWSPAPERS.git',
        'demo': '#',
    },
]

categories = ['All', 'AI & Data Science', 'Fullstack', 'Analytics']

# ── Routes ────────────────────────────────────────────────────────────────────

@app.route('/')
def index():
    return render_template(
        'index.html',
        education_data=education_data,
        achievements=achievements,
        skills=skills,
        projects_data=projects_data,
        categories=categories,
    )


@app.route('/contact', methods=['POST'])
def contact():
    data = request.get_json()
    # In production, send an email or store to DB here.
    return jsonify({'status': 'ok', 'message': 'Message received!'})


if __name__ == '__main__':
    app.run(debug=True, port=5000)
