# صالون أبو تدريجة

**إحلق بتجيب نتيجة**

A university front-end project for booking haircut appointments. Customers choose a barber, date, and time. The demo barber account can view and cancel its appointments.

## Live demo

[افتح صالون أبو تدريجة](https://najah-barber-shop.vercel.app/)

### Demo accounts

| Role | Email | Demo password |
| --- | --- | --- |
| Customer | `customer@example.com` | `demo123` |
| Barber | `barber@example.com` | `demo123` |

1. Sign in as the customer and book an appointment with **يوسف** or **عبد**.
2. Sign out and sign in as the barber. Select **عرض الحجوزات** to see the appointment.
3. Select **إلغاء الحجز** to cancel the test appointment.

Sign-in is simulated, and the session is stored in the browser. Use sample bookings for the demo.

## Built with

- React, JavaScript, JSX, HTML, and Tailwind CSS
- Vite and MockAPI
- Custom hooks for sign-in and booking requests
- Vercel for deployment

## Run locally

From the repository root, run:

```bash
cd web
npm ci
```

Create `web/.env.local` and set `VITE_BOOKINGS_URL` to your MockAPI resource URL ending in `/bookings`.

```bash
npm run dev
```

Open the local URL printed in the terminal.

## Team

Built by Abd Jadallah and Yousef Jadaa using GitHub branches and pull requests.
