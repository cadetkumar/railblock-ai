import re

with open('src/services/api.js', 'r', encoding='utf-8') as f:
    c = f.read()

c += "\nexport const getCsvDashboard = () => fetchApi('/csv-dashboard');\n"

with open('src/services/api.js', 'w', encoding='utf-8') as f:
    f.write(c)
