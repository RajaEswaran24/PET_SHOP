# Paws & Homes

Full-stack dog listing marketplace built with Django REST Framework and React.

## Run the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open the admin panel at `http://127.0.0.1:8000/admin/`.

## Run the frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.
