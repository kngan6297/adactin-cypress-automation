# Adactin Cypress Automation

## Giới thiệu

Project này là bộ test tự động (E2E) cho tính năng **Register** và **Login** của ứng dụng **Adactin Hotel App**, map 1-1 với manual test cases trên Google Sheets.

- **Trang web được test:** [Adactin Hotel App - Build 2](https://adactinhotelapp.com/HotelAppBuild2/)
- **Công nghệ sử dụng:** [Cypress](https://www.cypress.io/) + JavaScript
- **Manual Test Cases:** [Manual Test Cases - adactinhotelapp (Google Sheets)](https://docs.google.com/spreadsheets/d/1lKNES7r9Rjqsp7vnf0s9kr3q1G93CtwrqCk1oY-BA9U/edit?usp=sharing)

## Manual Test Cases

Bộ test case thủ công (Register & Login) được lưu trên Google Sheets:

https://docs.google.com/spreadsheets/d/1lKNES7r9Rjqsp7vnf0s9kr3q1G93CtwrqCk1oY-BA9U/edit?usp=sharing

### Automation coverage (18 manual test cases)

| Manual ID | File automation | Trạng thái |
|-----------|-----------------|------------|
| TC_REG_02 – TC_REG_11 (trừ 07, 09), TC_LOG_02 – TC_LOG_07 | `cypress/e2e/adactin_auth.cy.js` | 14 automated |

**Manual only (chỉ test tay trên Google Sheets):**
- `TC_LOG_01` — đăng nhập thành công (cần tài khoản thật đã kích hoạt)
- `TC_REG_01` — đăng ký thành công (cần nhập đúng Captcha)
- `TC_REG_07` — username trùng (cần Captcha hợp lệ)
- `TC_REG_09` — email trùng (cần Captcha hợp lệ)

**Tổng automation:** 14 test cases (`npx cypress run` — không pending/skip).

## Yêu cầu hệ thống

- **Node.js:** phiên bản **18.x** trở lên (khuyến nghị **20.x LTS**)
- **npm:** đi kèm khi cài Node.js
- Trình duyệt: Cypress tự quản lý (Chromium-based)

Kiểm tra phiên bản Node.js:

```bash
node -v
```

## Cấu trúc thư mục

```
adactin-cypress-automation/
├── cypress/
│   ├── e2e/
│   │   └── adactin_auth.cy.js    # TC_REG_02–11, TC_LOG_02–07
│   └── support/
│       ├── e2e.js
│       └── commands.js
├── cypress.config.js
├── package.json
└── README.md
```

## Hướng dẫn cài đặt

```bash
git clone https://github.com/kngan6297/adactin-cypress-automation.git
cd adactin-cypress-automation
npm install
```

## Hướng dẫn chạy test

### Chạy giao diện (Cypress Test Runner)

Mở Cypress ở chế độ interactive, chọn trình duyệt và click vào file test để chạy:

```bash
npx cypress open
```

### Chạy ngầm (Headless)

Chạy toàn bộ test trong terminal, không mở giao diện:

```bash
npx cypress run
```

```bash
npx cypress run --spec cypress/e2e/adactin_auth.cy.js
```

## Tài khoản test

| Trường | Giá trị |
|--------|---------|
| Username | `John` |
| Password | `Yoyo123` |

> `TC_LOG_01`, `TC_REG_01`, `TC_REG_07`, `TC_REG_09` chỉ test **thủ công** trên Google Sheets. Các test login automation còn lại dùng username `John` cho các case negative.
