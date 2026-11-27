# MMA Phone - Connect Your Phone to Local Website

## Purpose
Steps to view the Combat Arena Maroc website on your phone via local network.

## Prerequisites
- Phone and computer must be on the **same Wi-Fi network**
- Python installed on computer (or use the commands below)

## Step 1: Find Your IP Address
1. On your computer, open **Command Prompt** (Win + R, type `cmd`, press Enter)
2. Type: `ipconfig`
3. Look under **Wi-Fi** or **Ethernet** for **IPv4 Address**
   - Example: `192.168.100.126`
   - **Write this down** - you'll need it

## Step 2: Start the local server
1. Open **Command Prompt**
2. Navigate to the website folder:
   ```
   cd "C:\Users\moi_t\Desktop\TEST 1 CLAUDE COMBAT SPORT CODE"
   ```
3. Start the server:
   ```
   python -m http.server 8000
   ```
4. You'll see: `Serving HTTP on :: port 8000...`
   - Keep this window open!

## Step 3: Open on your phone
1. Unlock your phone and open **Brave** browser
2. In the address bar, type:
   ```
   http://YOUR-IP-ADDRESS:8000
   ```
   - Replace `YOUR-IP-ADDRESS` with the IP you noted in Step 1
   - Example: `http://192.168.100.126:8000`
3. Press **Enter**
4. The website will load with full design (CSS/JS working)

## What You'll See
- All pages: index, products, about, contact, etc.
- The italic design fix is active
- No unexpected italic text
- Full responsive design

## Step 4: Stop the server (when done)
1. Go back to the Command Prompt window
2. Press **`Ctrl + C`**
3. The server shuts down
   - You'll return to the folder prompt

## Troubleshooting
- **"Connection refused"** → Ensure phone and computer are on same Wi-Fi
- **"Page not loading"** → Check IP address is correct
- **Too slow** → Reduce image sizes or use faster connection
- **On different networks** → This won't work; both must share Wi-Fi

## Quick Commands Summary
```cmd
ipconfig                    # Find IP address
cd "C:\Users\moi_t\Desktop\TEST 1 CLAUDE COMBAT SPORT CODE"  # Navigate
python -m http.server 8000  # Start server
Ctrl + C                    # Stop server
```

## File Location
This guide is saved as: `MMA Phone.md` in your `TEST 1 CLAUDE COMBAT SPORT CODE` folder for easy access.

---
*Generated to help you reconnect your phone to the local website server.*