# Comms.AI Login Automation

This script automates the login process for the Comms.AI UAT environment.

## Prerequisites

1. Python 3.7 or higher
2. Playwright library

## Installation

Install the required dependencies:

```bash
pip install playwright
playwright install chromium
```

## Usage

Run the script:

```bash
python commslogin.py
```

## Script Details

- **URL**: https://uat.app.comms.ai
- **Username**: testuser@gmail.com
- **Password**: jioMTe2Qjx

## Features

- Automated browser navigation
- Form filling (username and password)
- Login button click
- Wait for successful navigation to narratives page
- Screenshot capture on success or error
- Error handling

## Output

- Success: Screenshot saved as `comms_login_success.png`
- Error: Screenshot saved as `comms_login_error.png`

## Customization

To run in headless mode, change:
```python
browser = p.chromium.launch(headless=True)
```

## Notes

- The browser will remain open for 3 seconds after successful login to verify the result
- The script waits for the URL to change to the narratives page as confirmation of successful login
