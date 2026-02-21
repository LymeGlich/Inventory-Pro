import pandas as pd
import psycopg2
import os
import sys

def generate_report():
    conn = psycopg2.connect(os.getenv('DATABASE_URL'))
    query = "SELECT * FROM products"
    df = pd.read_sql(query, conn)
    
    output_path = 'public/reports/inventory_report.xlsx'
    os.makedirs('public/reports', exist_ok=True)
    df.to_excel(output_path, index=False)
    print(f"Report generated: {output_path}")
    conn.close()

if __name__ == "__main__":
    generate_report()