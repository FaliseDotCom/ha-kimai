# Kimai

[Kimai](https://www.kimai.org/) is a free, open-source time-tracking application. Track
time against customers, projects and activities, then turn it into reports, exports and
invoices. This app runs Kimai on your Home Assistant server, together with its own MariaDB
database, so there is nothing else to install.

## Requirements

- Home Assistant OS or a Supervised installation, version 2026.7 or later.
- A 64-bit system: `amd64` (most PCs and NUCs) or `aarch64` (Raspberry Pi 4 or 5, and
  most other ARM boards).
- Around 1.5 GB of free disk space for the app, plus room for your data.
- Around 300 MB of free memory while Kimai is running.

The first installation builds the app on your own device. Expect it to take a few minutes,
or longer on a Raspberry Pi.

## Installation

1. Add this repository to Home Assistant. Go to **Settings** > **Apps** > **Install app**,
   open the three-dots menu in the top-right corner, select **Repositories**, then add:

   ```text
   https://github.com/FaliseDotCom/ha-kimai
   ```

2. Find **Kimai** in the app store and select **Install**.
3. Open the **Configuration** tab and set `admin_email` and `admin_password`. See
   [First start](#first-start).
4. Go back to the **Info** tab, turn on **Watchdog**, and select **Start**.
5. Open the **Log** tab. The first start takes a minute or two while the database is
   created. Kimai is ready when the log shows `resuming normal operations`.

## First start

Kimai does not allow visitors to sign up, so the app creates the first administrator for
you. Before the very first start, fill in:

| Option           | Value                       |
| ---------------- | --------------------------- |
| `admin_email`    | Your email address          |
| `admin_password` | A password of 8+ characters |

The account is created with the user name `admin`. You can log in with either the user name
or the email address.

These two options are only read while Kimai has no users. Once you have logged in, change
the password inside Kimai (open your profile from the avatar in the top-right corner, then
the **Password** tab), then clear both
options in the app configuration so the password is no longer stored there. Changing
the options later does **not** change the existing account.

If you start the app without these options on a fresh install, it stops with a message
in the log asking you to set them.

## Opening Kimai

Kimai runs on its own port, **8001**, separate from the Home Assistant interface.

### From the app page

Select **Open web UI** on the app's **Info** tab. This opens
`http://<your-home-assistant-address>:8001` in a new tab. It works on any device on your
home network, including the Home Assistant Companion app on Android and iOS.

### On your phone

In the Companion app, go to **Settings** > **Apps** > **Kimai** and select **Open web UI**.
Kimai opens in your phone's browser. Kimai's interface works well on small screens; to keep
it one tap away, use your browser's **Add to home screen** option.

The address uses the host name you connected to Home Assistant with. When you are away from
home and connect through Home Assistant Cloud or another remote URL, port 8001 is usually not
reachable. Set up [remote access](#remote-access) if you want to use Kimai away from home.

### In the Home Assistant sidebar (optional)

This app does not use Home Assistant's built-in sidebar integration (called *ingress*),
because Kimai cannot run under the changing sub-path that ingress uses. You can still add
Kimai to the sidebar with a **Webpage** dashboard:

1. Go to **Settings** > **Dashboards** and select **Add dashboard**.
2. Choose **Webpage** and enter Kimai's address, for example
   `http://homeassistant.local:8001`.
3. Give it a title such as *Kimai*, pick an icon such as `mdi:timer-outline`, and keep
   **Show in sidebar** turned on.

Two things to keep in mind:

- The browser loads Kimai directly, so the sidebar entry only works where Kimai's address
  is reachable, normally on your home network.
- If you open Home Assistant over `https://`, the address of the dashboard must use
  `https://` too, or the browser blocks the page. Use your [remote access](#remote-access)
  address in that case.

## Configuration

Example configuration:

```yaml
admin_email: you@example.com
admin_password: a-long-random-password
trusted_hosts: homeassistant.local|192.168.1.10|kimai.example.com
trusted_proxies: 127.0.0.1,172.30.32.0/23
```

Restart the app after changing any option.

### Option: `admin_email`

Email address of the first administrator. Only used while Kimai has no users. See
[First start](#first-start).

### Option: `admin_password`

Password of the first administrator, at least 8 characters. Only used while Kimai has no
users. See [First start](#first-start).

### Option: `trusted_hosts`

Every host name you use to reach Kimai, separated by `|`. Kimai rejects requests for any
other host name with an *Untrusted Host* error (HTTP 400). This protects against host header
attacks, for example on password reset links.

```yaml
trusted_hosts: homeassistant.local|192.168.1.10|kimai.example.com
```

Each name matches exactly, and also its subdomains: `example.com` accepts
`kimai.example.com`. Start a name with `^` to accept only that name. A value with any other
regular expression syntax, such as escaped dots (`kimai\.example\.com`), is used as a
regular expression as it is, which also matches longer host names that contain it.

Leave it empty to accept every host name, which is convenient while you are testing on your
home network. Kimai then turns password reset off, because its reset links could point at
any host. Set it before you make Kimai reachable from the internet.

### Option: `trusted_proxies`

A comma-separated list of IP addresses or ranges (CIDR) of reverse proxies that sit in
front of Kimai. Kimai only trusts the `X-Forwarded-*` headers from these addresses, which
it needs to know the visitor's real IP address and whether the original request used HTTPS.

The default, `127.0.0.1,172.30.32.0/23`, covers proxies that run as another Home Assistant
app, such as NGINX Proxy Manager or Cloudflared. Add the address of any proxy that runs
elsewhere on your network.

### Option: `mailer_from`

The sender address for emails from Kimai, for example `kimai@example.com`. Optional.

### Option: `mailer_url`

The mail server Kimai uses to send email, such as password reset links. Optional; without
it Kimai sends no email. The format is a
[Symfony Mailer DSN](https://symfony.com/doc/current/mailer.html#using-built-in-transports):

```yaml
mailer_url: smtp://user:password@smtp.example.com:587
```

Characters with a special meaning in a URL, such as `@`, `:` or `/` inside the user name or
password, must be URL-encoded, so `@` becomes `%40`.

Both mail options are hidden until you select **Show unused optional configuration options**
on the **Configuration** tab.

### Port

The **Network** section of the **Configuration** tab sets the port Kimai is published on.
Change it if port 8001 is already in use on your server. Clear it to stop publishing Kimai
on your network entirely, for example when a proxy app is the only way in.

## Remote access

To use Kimai away from home, put it behind a reverse proxy that provides HTTPS, such as the
**Cloudflared** or **NGINX Proxy Manager** app, and point the proxy at:

```text
http://<your-home-assistant-ip>:8001
```

Then:

1. Add the public host name to [`trusted_hosts`](#option-trusted_hosts), for example
   `kimai.example.com`.
2. Make sure the proxy's address is in [`trusted_proxies`](#option-trusted_proxies). If
   Kimai redirects you to `http://` addresses or shows the proxy's IP address as the
   visitor's, the proxy is not trusted yet.
3. Turn on two-factor authentication for every Kimai account, on the **Two-Factor (2FA)**
   tab of each user's profile.

Never expose port 8001 directly to the internet without HTTPS.

## Extras in this app

The app adds seven Kimai plugins, made for this app and maintained in the same repository:
a quick start bar, reporting extras, short time entries, inline timesheet editing,
timesheet extras, ODT templates and export extras.

### Quick start bar

A bar to start and stop time recording without opening a form. It replaces Kimai's own
start button and sits on its own row directly below the top bar of every page, above the
page's own buttons and filters.

- **Description:** type what you are working on. Recent descriptions are suggested; picking
  one fills in the project and activity it was last booked on.
- **Project and activity:** projects are grouped by customer, and the activity list only
  offers activities that can be booked on the selected project. The **+** buttons next to
  them add a new project or activity; see below.
- **Tags** (tag icon): tick existing tags, or type new ones separated by commas if you may
  create tags. The icon shows how many tags are chosen.
- **Billable** (coins icon): shows whether the record will be billable. It follows Kimai's rule
  (billable when the customer, project and activity all are) until you press it; then your
  choice counts. It only appears if you may change the billable setting.
- **Timer or manual mode:** the two small icons next to the green button switch between
  them, as in Toggl Track. Your browser remembers the last choice.
  - **Timer mode** (clock): the green **Start** button (▶) starts a record now. Fill in a
    start time (and a date, if not today) to have it running since then instead. There is
    no end time: the record runs until you stop it.
  - **Manual mode** (list): fill in a date, start time and end time, and the green **Add**
    button (+) adds a finished record. Times can be typed short, such as `915` or `945p`, and
    an end time before the start time is taken as the next day. The date is today unless
    you change it.

**While a record runs**, the bar shows the running record in the same fields, with its date
and start time, a running clock and a red stop button. Everything can be changed while it
runs: the description, project, activity, tags, billable setting, and the date and time it
started. Each change is
saved as soon as you leave the field or pick an option; there is no save button, and Enter
saves too. Changing the start time moves the clock. If Kimai refuses a change, for example
a start time in the future, the reason appears below the bar.

**In manual mode while a record runs**, the bar keeps showing the running record, but with
an end time instead of the clock, and a green ✓ button instead of the stop button. Change its
date and times if needed, enter the end time and press ✓ or Enter: the record is saved as a
finished record with exactly those times. This is the way to fix up a record you started
with a play button but did not actually work on until later.

**+** next to the project picker adds a new project: type its name and its customer, an
existing one or a new one. **+** next to the activity picker adds a new activity; it can be
used on every project, unless the selected project only allows its own activities. The new
project or activity is selected straight away. Everything else uses Kimai's defaults and can
be changed later under **Administration**. A name that already exists picks that project or
activity instead of adding a second one. The buttons only appear if you may create projects
or activities; a new customer also needs permission to create customers.

On **My times**, every record has a green play button next to its menu. In timer mode it
continues that record: a new record starts now with the same description, project, activity,
tags and billable setting. In manual mode it copies those into the bar instead, without
starting anything: enter the date, start and end time, and press **Add**.

The running record stands out in the lists on **My times** and **All times**: it is tinted,
with the same green edge as the bar, and has a pulsing green play button instead of its play
button and menu. Click it anywhere to scroll up to the bar, ready to change it there.
Wherever a running record's time is shown, in the bar, the lists or on the dashboard, it ticks
along with a colon that blinks with the seconds.

The bar starts and stops records the same way the rest of Kimai does, so Kimai's settings
for rounding and for how many records may run at once apply. When only one record may run,
starting a new one stops the running one. In the **punch in/out** and **fixed start time**
tracking modes, the bar has no date, times or manual mode: records start and stop now.

With Kimai open in more than one tab or window, a record started or stopped in one shows up
in the others: they check every 30 seconds, and as soon as you switch to them, and reload
when it changed. A tab waits with that while a dialog is open, while you are typing, and
after you changed a field that is not saved yet, such as a description typed in the bar.

Each user can hide the bar for themselves: turn off **Show quick start bar** in their
preferences (click your name, then **Preferences**). Kimai's own start button then comes
back, and the play buttons on **My times** go away.

Kimai rounds start times down to the minute by default, so a new record's clock can start at
up to 59 seconds. To record exact seconds, turn rounding off in [`local.yaml`](#localyaml):

```yaml
kimai:
  timesheet:
    rounding:
      default:
        begin: 0
        end: 0
```

### Reporting extras

**Quarterly views.** **Reporting** > **Quarterly view for one user** and **Quarterly view for
all users** work like Kimai's yearly views, for one quarter: a column per month, the same
filters and the same download. The arrows next to the quarter step to the previous or next
quarter; the menu between them picks one of the last twelve. Quarters follow the calendar,
January to March and so on. They are listed between the monthly and yearly views.

**Period view for one user.** **Reporting** > **Period view for one user** is the same report
for any period you pick with the date field, which offers this week, recent months, quarters
and years, or type your own dates. The arrows next to it move one period back or forward. Up
to 62 days it has a column per day, like the monthly view; a longer period has a column per
month, like the yearly view. **Total period** covers everything from your first to your last
record. It opens on the current month and is listed after the yearly view.

**Reporting overview.** On the **Reporting** page, the icons of the weekly, monthly,
quarterly, yearly and period views carry a letter for their period (**W**, **M**, **Q**, **Y**,
**P**), and the period in their name is bold, so the views are easier to tell apart.

**Period on the project report.** **Reporting** > **Projects** gets a date field next to the
project picker. The report then counts only the records in that period: the totals, the
yearly cards and the user and activity tabs, and the **Not exported** and **Not invoiced**
links open that period. The field starts with the project's own start and end date when the
project has both, and is empty otherwise; empty means all time. The budget bars always count
all records, as a budget is not tied to a period.

**Weekly, monthly, quarterly, yearly and period view for one user.** These reports under
**Reporting** get two charts above their table: a bar chart of the hours per day (per month
in the quarterly and yearly view), stacked by project, and a doughnut chart of each project's
share. They follow the period and user picked in the report. In the table below the charts,
projects are indented under their customer and activities under their project, and customer
and project names link to their detail pages if you may open those. Buttons next to the
period picker switch to the other views for the same user, for example **Week**, **Month**,
**Quarter** and **Period** in the yearly view. **Period** opens on exactly the period you are
looking at, so you can widen or narrow it from there. The other views show the period with
today in it when the current one contains today, and otherwise the start of the current
period.

Select **Customer** or **Total** at the top of the table to sort it by name or by hours, and
select it again to reverse the order. Projects and activities are sorted within their
customer and project, and the reports remember your choice in this browser. The hours in the
legend under the doughnut chart open the records they count, like the totals in the table.

**Summary report.** **Reporting** > **Summary** shows where your time went in one page:

- totals for the period: total time, billable time and, if you may see rates, the amount;
- a bar chart of the time per day (for periods up to two months) or per month, coloured by
  project, customer, activity or user;
- a doughnut chart and a breakdown per project, customer, activity or user, which opens to
  show the time per description. Descriptions of other people's records on projects,
  customers or activities limited to teams you are not in are hidden; their time still counts.

**Dashboard widget.** **Your working hours by project per week** shows one week on the dashboard in the
same style: a bar chart of the hours per day stacked by project, and a doughnut chart with each
project's share. The arrows step to the previous or next week. Below the charts, the totals
for today, the week, the month and the year open the matching user
report. To use it instead of Kimai's own **My working hours** chart, open the dashboard's
**Settings**, add **Your working hours by project per week**, and remove **My working hours**.

**Hours overview widget.** Kimai's **Today**, **This week**, **This month** and **This year**
cards count everyone's hours, which their titles do not say. The **Hours overview** widget
shows the same four cards under clear headings: **My hours** with your own hours, and, if you
may see other people's records, **Everyone's hours** below it. Each card opens the matching
report: your own user report, or the report for all users. Add it under the dashboard's
**Settings** and remove Kimai's four duration cards.

The icons of Kimai's duration cards on the dashboard open the matching report too. **Today**,
**This week**, **This month** and **This year** count everyone's hours and are shown to users
who may see other people's records; they open the weekly, monthly and yearly report for all
users. The **My working hours today**, **this week**, **this month** and **this year** cards
count only your own hours and open your own user reports. A day has no report of its own, so
the today cards open the week.

**Colours and short records.** The charts use the colours of your projects, customers and
activities in Kimai. When two of them are too alike to tell apart, for example two projects
that both take their customer's red, the smaller one gets a clearly different colour, and the
legend or breakdown shows which is which. Bars of a few minutes are drawn at a minimum height
and small slices at a minimum size, so even a 15-minute record stays visible; hover over them
for the exact time. Bar charts with more than eight groups combine the smallest into
**Other**; the doughnut chart and its legend always show every group.

Pick the period with the date field; its menu offers this week, last week, recent months,
quarters and years. The arrows next to it move one period back or forward. The report starts
with your own time this week. Users who may see other people's reports can choose a
colleague or **All users**.

### Short time entries

Start and end times and durations can be typed in short form. They
are completed when you leave the field, before Kimai calculates the other times, so typing
a start of `945` and a duration of `10` sets the end to 9:55.

Times:

| You type | Becomes                         |
| -------- | ------------------------------- |
| `9`      | 9:00                            |
| `945`    | 9:45                            |
| `1330`   | 13:30 (1:30 PM on a 12-hour clock) |
| `9.45`, `9,45`, `9h45` | 9:45              |
| `945p`, `9:45 pm` | 9:45 PM                |

Durations: one or two digits are minutes, three or four digits are hours and minutes.

| You type | Becomes          |
| -------- | ---------------- |
| `10`     | 0:10 (minutes)   |
| `90`     | 1:30 (minutes)   |
| `130`    | 1:30             |
| `1045`   | 10:45            |

Other ways of writing a duration that Kimai already understood, such as `1:30`, `1.5` or
`1h30m`, keep working. Note that a plain number used to mean hours in Kimai (`2` was two
hours); with this plugin it means minutes. This applies to the record dialog, to
**Weekly hours** and to every other form with a time or duration field.

### Inline timesheet editing

On **My times** and **All times**, your own records can be changed in place: click a record and all its cells become fields, with the cell you clicked
ready for typing. Tab moves to the next field. Press Enter, or leave the record with Tab or a
click elsewhere, to save all changes at once; Escape cancels. Kimai then reloads the list, so
day totals and prices stay right.

| Column | How it is edited |
| ------ | ---------------- |
| Date | Moves the record to another day; start, end and duration stay the same. |
| Begin | Changes the start; the end time stays, so the duration changes. An end on the next day moves back to the start's day when it now fits there. |
| End | Changes the end; an end before the start is on the next day. |
| Duration, Break | Type `1:30`, `90`, `1.5` or `1h30m`; a new duration moves the end. |
| Customer, Project | Pick a project, grouped by customer. The activity list then shows that project's activities; if the record's activity does not fit, pick a new one. |
| Activity | Pick from the activities of the record's project. |
| Description | Enter saves, Shift+Enter starts a new line. |
| Tags | Type tag names separated by commas. New tags are created if you may create tags. |
| Billable | A checkbox. |

The project and activity pickers have the same **+** buttons as the quick start bar, to add a
new project (with a new or existing customer) or activity and select it right away.

Only your own records can be edited this way, also on **All times**, and only the fields
Kimai lets you change: exported or locked records, and times in a tracking mode that does not
allow editing them, are left alone. So is the running record: change it in the quick start
bar, which a click on it scrolls to. Clicking a record no longer opens Kimai's edit dialog,
also not for someone else's record: use **Edit** in the record's actions menu for that.
Changing the project or activity recalculates billable and the rates, as in Kimai's own
dialog. If Kimai refuses a change, its reason is shown and the record stays open so you can
correct it.

Each user can turn this off with **Edit records directly in the list** in their preferences
(click your name, then **Preferences**).

### Timesheet extras

**Collapsible days.** Turn on **Show daily stats in timesheet** in your preferences (click
your name, then **Preferences**) to get a row per day with the day's total on **My times** and
**All times**. That row then sits at the top of its day instead of below it.

- Click a day's row to collapse the day to just that row, with its total; click it again to
  expand it.
- The button before **Customize display**, at the top of the list, collapses all days. When
  all days are collapsed, it expands them all.
- Your browser remembers which days are collapsed, separately for **My times** and **All
  times** and for each user. After **Collapse all**, days on other pages and new days start collapsed too,
  until you press **Expand all**.

Selecting all records with the checkbox at the top of the list also selects the records in
collapsed days.

**Quick filters.** On **My times** and **All times**, the time range, customer and project
filters sit next to the search field. A change applies straight away: the list reloads with
the new filter. The time range keeps its menu of preset periods, and picking a customer limits
the projects on offer. To pick several customers or projects, add them one after another; the
list reloads after each one. Customer and project are also in the filter menu, where they wait
for its **Search** button; both places show the same choice.

**Closable filters.** The filter menu next to the search field on Kimai's lists closes when you
click anywhere outside it, and has a **Close** button next to **Search**. Kimai's own filter
menu only closes with the filter button.

### ODT templates

Exports and invoices from your own LibreOffice Writer documents (`.odt`), laid out the way
you want: your own fonts, logo, columns and table style.

**Exports.** Every `.odt` file in the `export` folder of the app's configuration folder (see
[Customising Kimai](#customising-kimai)) shows up in the **Export** menu on **My times** and
**All times**, named after the file. Filter the list, for example on one project and last
quarter, open **Export** and pick your template: the download holds exactly the records the
list shows, oldest first. On Kimai's **Export** page, the templates sit under the **ODT**
button. The folder starts with an example, `Timesheet.odt`.

**Invoices.** Every `.odt` file in the `invoices` folder can be chosen as the **Invoice
document** of an invoice template, under **Invoices** > **Templates**. The folder starts
with an example, `Invoice.odt`.

**Uploading.** Kimai's own upload button does not accept ODT files, so the extra has its
own page: **Invoices** > **Templates** > **ODT templates**. Choose the file, choose
**Export** or **Invoice**, and press **Upload**. Tick **Replace a template with the same
name** to upload a new version of a template. The list below shows all ODT templates, to
download or delete; a document that an invoice template uses cannot be deleted. Like
Kimai's upload, the page is only for the super admin, and files can be at most 2 MB. You can
also copy templates into the folders over Samba.

**Making a template.** Download an example from the list, open it in LibreOffice Writer,
change it, save it under a new name and upload it. A new or changed template is used
straight away.

- Type placeholders such as `${entry.date}` where Kimai's values go. Formatting you apply to
  a placeholder, such as bold, applies to its value.
- The table row that holds an `${entry.…}` placeholder repeats once per record. A row with
  only other placeholders, such as a total, appears once.
- Useful record values: `${entry.date}`, `${entry.begin_time}`, `${entry.end_time}`,
  `${entry.duration_format}` (2:30), `${entry.duration_decimal}` (2.50),
  `${entry.description}`, `${entry.activity}`, `${entry.project}`,
  `${entry.user_display}`, `${entry.tags}`, `${entry.rate}`, `${entry.total}`, and
  `${entry.meta.name}` for a custom field with the internal name `name`.
- In exports: `${export.begin}` and `${export.end}` (the period), `${export.duration}`,
  `${export.duration_decimal}`, `${export.total}`, `${export.count}`,
  `${export.customers}`, `${export.projects}`, `${export.activities}`, `${export.users}`,
  `${export.author}` and `${export.date}` (today).
- In invoices: the same placeholders as Kimai's Word invoices, such as `${invoice.number}`,
  `${invoice.total}` and `${customer.company}`; see
  [Kimai's invoice template documentation](https://www.kimai.org/documentation/invoice-templates.html).
- A misspelled placeholder stays in the document as written, so you can spot it.

Users who may not see rates get empty amounts in exports, as in Kimai's own exports. The
[plugin's documentation](https://github.com/FaliseDotCom/kimai-odt-templates-bundle#readme)
lists all export placeholders.

### Export extras

**Column order of export templates.** On the **Export** page, search for records; below the
preview, the **+** button creates an export template and the pencil next to a template edits
it. The export puts the **Table columns** in the order shown in the form. Drag a column to
move it; the order is kept when you open and save the template again. Kimai does this itself
since version 2.69, which this app contains, so the extra turns its own column order off. It
adds it on older Kimai versions, where the form lists the columns in Kimai's own order and
saving the template again exports them in that order.

An export template only shows up in the **Export** menu of **My times** and **All times**
when **Allow access for all users** is on. Without it, the template is only on the
**Export** page.

### Turning an extra off

Create a folder with the extra's name inside the `plugins` folder of the app's
configuration folder, put an empty file named `.disabled` in it, and restart the app:

- `plugins/ReportingGraphsBundle/.disabled` turns off the reporting extras.
- `plugins/QuickTimerBarBundle/.disabled` turns off the quick start bar for everyone; to hide it
  for one user only, see [Quick start bar](#quick-start-bar).
- `plugins/ShortTimeEntriesBundle/.disabled` turns off the short time entries.
- `plugins/InlineTimesheetEditBundle/.disabled` turns off inline editing for everyone; to
  turn it off for one user only, see [Inline timesheet editing](#inline-timesheet-editing).
- `plugins/TimesheetExtrasBundle/.disabled` turns off the timesheet extras.
- `plugins/OdtTemplatesBundle/.disabled` turns off the ODT templates.
- `plugins/ExportExtrasBundle/.disabled` turns off the export extras.

Remove the folder and restart to turn the extra back on.

## Customising Kimai

The app has its own configuration folder, which you can reach with the **Samba share** or
**Studio Code Server** app. It is the `app_configs` share, in the folder whose name ends in
`_kimai`.

### `local.yaml`

Kimai's advanced settings, such as time rounding rules, LDAP or SAML sign-in, and
permission changes, live in a file called `local.yaml`. Place it in the app's configuration
folder and restart the app. See [Kimai's documentation on
local.yaml](https://www.kimai.org/documentation/local-yaml.html) for what it can contain.

An error in `local.yaml` stops Kimai from starting. If that happens, the log names the
problem; fix or remove the file and restart.

### Plugins

Copy each [Kimai plugin](https://www.kimai.org/store/) into the `plugins` folder inside the
app's configuration folder, so that you end up with, for example,
`plugins/ExamplePluginBundle/`. Then restart the app; Kimai rebuilds its cache on every start
and picks the plugin up. Some plugins also need an install command, described in the
plugin's own documentation; see [Running Kimai commands](#running-kimai-commands).

### Export and invoice templates

Kimai's own template folders live in the app's configuration folder, so templates survive
updates and you can edit them there:

- `export` holds export templates: ODT files for the [ODT templates](#odt-templates), and
  Kimai's own Twig templates (`.html.twig` and `.pdf.twig`) as described in
  [Kimai's export documentation](https://www.kimai.org/documentation/export.html).
- `invoices` holds invoice documents: ODT files, and the Word and Excel documents you upload
  in Kimai under **Invoices** > **Templates**.

The app creates both folders when they do not exist yet, with an example in each. Kimai
picks up new ODT files straight away; restart the app after adding a Twig template.

### Running Kimai commands

Kimai has a command line for maintenance tasks, such as resetting a password or installing a
plugin. The app includes `kimai-console`, which runs those commands with the right user and
database settings. It needs the **Advanced SSH & Web Terminal** app with *Protection mode*
turned off. In its terminal, run for example:

```bash
docker exec -it "$(docker ps --quiet --filter name=kimai)" kimai-console kimai:user:list
```

Replace `kimai:user:list` with the command you need; `list` shows them all. Turn *Protection
mode* back on afterwards.

## Backups

The app is included in Home Assistant backups. Kimai is stopped while the backup is made, so
that the database is copied in a consistent state, and starts again afterwards. For a small
database this takes well under a minute.

A backup contains everything: the database, uploaded files such as invoice templates, the
configuration folder and the options. Restoring the app from a backup restores all of it.

Uninstalling the app **deletes the database**. Create a backup first if you might want your
data back.

## Updates

The app's version number is the Kimai version it contains. Before you update:

1. Create a backup that includes Kimai. Database changes during an update cannot be undone,
   and Kimai cannot be downgraded without restoring a backup.
2. Read the [Kimai release notes](https://github.com/kimai/kimai/releases) for the versions
   you are skipping.

Kimai upgrades its database automatically on the first start after an update.

## Troubleshooting

Start with the **Log** tab of the app. Kimai and MariaDB both write to it, and messages
from the app itself start with `[kimai-app]`.

**"No Kimai users exist yet"**
: Set `admin_email` and `admin_password` and start the app again. See
  [First start](#first-start).

**"Untrusted Host" or HTTP 400**
: The host name in your browser's address bar does not match `trusted_hosts`. Add it, or
  clear the option.

**Kimai keeps redirecting to `http://` behind a proxy**
: The proxy is not listed in `trusted_proxies`. See [Remote access](#remote-access).

**The app fails to start right after installation**
: Check that port 8001 is not used by another app, or pick a different port in the
  **Network** section.

**Forgotten administrator password**
: If email is configured, use **Forgot password** on the login page. Otherwise, reset it
  from the command line, as described in [Running Kimai commands](#running-kimai-commands):

  ```bash
  docker exec -it "$(docker ps --quiet --filter name=kimai)" kimai-console kimai:user:password admin
  ```

**A page breaks after adding a plugin**
: A broken or incompatible plugin can stop Kimai from loading. Remove it from the `plugins`
  folder, or [turn it off](#turning-an-extra-off), and restart the app.

## Security

- Use a long, unique administrator password and turn on two-factor authentication.
- Set `trusted_hosts` before Kimai is reachable from outside your home network.
- Only reach Kimai over HTTPS from the internet; see [Remote access](#remote-access).
- The database is only reachable from inside the app; it is never published on your
  network. Its password is generated on first start and stored in the app's private data.

## Support

- Problems with this app: [open an issue](https://github.com/FaliseDotCom/ha-kimai/issues).
- Problems with one of the [extras](#extras-in-this-app): open an issue in its own
  repository:
  [quick start bar](https://github.com/FaliseDotCom/kimai-quick-timer-bar-bundle/issues),
  [reporting extras](https://github.com/FaliseDotCom/kimai-reporting-graphs-bundle/issues),
  [short time entries](https://github.com/FaliseDotCom/kimai-short-time-entries-bundle/issues),
  [inline timesheet editing](https://github.com/FaliseDotCom/kimai-inline-timesheet-edit-bundle/issues)
  or [timesheet extras](https://github.com/FaliseDotCom/kimai-timesheet-extras-bundle/issues).
- Questions about using Kimai: [Kimai documentation](https://www.kimai.org/documentation/)
  and [Kimai discussions](https://github.com/kimai/kimai/discussions).
