import csv

def escape(value):
    if value is None or value.strip() == "":
        return "NULL"
    return "'" + (
        value.replace("'", "''")  # escape single quotes
             .replace("\n", " ")  # remove newlines
             .replace("\r", " ")  # remove carriage returns
    ) + "'"

def escape_number(value):
    if value is None or value.strip() == "":
        return "NULL"
    return value

with open("DMart.csv", newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    lines = [
        "CREATE TABLE products (id SERIAL PRIMARY KEY, name TEXT, brand TEXT, price NUMERIC(10,2), discounted_price NUMERIC(10,2), category TEXT, subcategory TEXT, quantity TEXT, description TEXT, breadcrumbs TEXT);"
    ]

    for row in reader:
        sql = (
            "INSERT INTO products (name, brand, price, discounted_price, category, subcategory, quantity, description, breadcrumbs) VALUES ("
            f"{escape(row['Name'])}, "
            f"{escape(row['Brand'])}, "
            f"{escape_number(row['Price'])}, "
            f"{escape_number(row['DiscountedPrice'])}, "
            f"{escape(row['Category'])}, "
            f"{escape(row['SubCategory'])}, "
            f"{escape(row['Quantity'])}, "
            f"{escape(row['Description'])}, "
            f"{escape(row['BreadCrumbs'])}"
            ");"
        )
        lines.append(sql)

with open("init.sql", "w", encoding="utf-8") as f:
    f.write("\n".join(lines))
