import pandas as pd
import psycopg2
import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet

def generate_pdf_report():
    conn = psycopg2.connect(os.getenv('DATABASE_URL'))
    
    # Get Sales Data
    query = """
    SELECT p.name, SUM(ii.quantity) as total_quantity, SUM(ii.quantity * ii.unit_price) as total_revenue
    FROM invoice_items ii
    JOIN invoices i ON ii.invoice_id = i.id
    JOIN products p ON ii.product_id = p.id
    WHERE i.type = 'sales'
    GROUP BY p.name
    ORDER BY total_revenue DESC
    """
    df = pd.read_sql(query, conn)
    
    output_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'public', 'reports', 'sales_analysis.pdf')
    os.makedirs('public/reports', exist_ok=True)
    
    doc = SimpleDocTemplate(output_path, pagesize=letter)
    elements = []
    styles = getSampleStyleSheet()
    
    elements.append(Paragraph("Sales Analysis Report", styles['Title']))
    elements.append(Spacer(1, 12))
    
    # Table Data
    data = [['Product', 'Quantity Sold', 'Revenue']]
    for _, row in df.iterrows():
        data.append([row['name'], str(row['total_quantity']), f"${row['total_revenue']:.2f}"])
    
    t = Table(data)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    
    elements.append(t)
    doc.build(elements)
    print(f"PDF Report generated: {output_path}")
    conn.close()

if __name__ == "__main__":
    generate_pdf_report()