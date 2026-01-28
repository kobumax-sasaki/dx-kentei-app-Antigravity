import pandas as pd

file_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\DX_syllabus_V5_table.xlsx'

try:
    df = pd.read_excel(file_path)
    print("ALL COLUMNS:")
    for col in df.columns:
        print(f"- {col}")
    print("-" * 20)
    print("First row values:")
    for col in df.columns:
        print(f"{col}: {df.iloc[0][col]}")
except Exception as e:
    print(f"Error reading excel: {e}")
