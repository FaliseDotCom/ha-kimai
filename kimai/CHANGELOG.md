# Changelog

All notable changes to this app are documented here. The version number is the Kimai
version the app contains; see the
[Kimai releases](https://github.com/kimai/kimai/releases) for changes in Kimai itself.

## 2.77.0.3

- Timesheet extras: the time range, customer and project filters next to the search field have
  their label above them, and the customer and project filters are as wide as the chosen names.
  The page's buttons line up with the search field on every screen width.
- Timesheet extras: a customer or project chosen next to the search field now shows in the
  filter menu right away, and the browser's back button shows the filters that belong to the
  list.

## 2.77.0.2

- Timesheet extras: a customer or project chosen in the filters next to the search field stays
  on one line, shortened when it does not fit, so the page's buttons line up with the search
  field.

## 2.77.0.1

- Reporting extras: the doughnut charts and their legends now show every project by name,
  each with its own colour, instead of combining the smallest into **Other**. The bar charts
  still combine them when there are more than eight.
- Timesheet extras: **My times** and **All times** get a customer filter next to the project
  filter, so a link to a customer's records shows which customer it is. The project filter is
  back in the filter menu as well; both places show the same choice.

## 2.77.0

- Kimai 2.77.0. See the release notes of
  [2.75.0](https://github.com/kimai/kimai/releases/tag/2.75.0),
  [2.76.0](https://github.com/kimai/kimai/releases/tag/2.76.0) and
  [2.77.0](https://github.com/kimai/kimai/releases/tag/2.77.0), which include many security
  fixes.
- When email is set up, Kimai sends a message when your email address changes, or when an API
  token is added or deleted.
- The monthly projects report can be exported to Excel.
- Your own scripts that change data through Kimai's API with a browser login, instead of an
  API token, may now be refused. See
  [Kimai's upgrade notes](https://github.com/kimai/kimai/blob/main/UPGRADING.md). API tokens
  keep working as before.

## 2.74.0

- Kimai 2.74.0. See the release notes of
  [2.73.0](https://github.com/kimai/kimai/releases/tag/2.73.0) and
  [2.74.0](https://github.com/kimai/kimai/releases/tag/2.74.0), which include several
  security fixes.
- Kimai no longer has a financial year setting: the yearly reports and the dashboard
  widgets, including those of the reporting extras, now always use the calendar year. For
  figures over your financial year, pick that date range in the **Period view for one user**
  or in the export.

## 2.72.0.1

- Reporting extras: new **Period view for one user**, the user report for any date range,
  with the same charts and download. The weekly, monthly, quarterly and yearly views get a
  **Period** button that opens it on the period you are looking at.
- Reporting extras: **Reporting** > **Projects** gets a date field next to the project
  picker, which limits the report to a period. It starts with the project's own start and
  end date.
- Timesheet extras: the time range and project filters of **My times** and **All times** sit
  next to the search field, and apply straight away.

## 2.72.0

- Kimai 2.72.0. See the [Kimai 2.72.0 release notes](https://github.com/kimai/kimai/releases/tag/2.72.0),
  which include several security fixes.
- Kimai now runs on PHP 8.5.
- Password reset links now expire after half an hour.
- Invoice history can be searched by invoice number, and unpaid invoices stand out in the
  lists.

## 2.71.0.1

- Timesheet extras: the arrow that collapses a day now sits in the checkbox column, in line
  with the record checkboxes, instead of before the date.

## 2.71.0

- Kimai 2.71.0. See the release notes of
  [2.68.0](https://github.com/kimai/kimai/releases/tag/2.68.0),
  [2.69.0](https://github.com/kimai/kimai/releases/tag/2.69.0),
  [2.70.0](https://github.com/kimai/kimai/releases/tag/2.70.0) and
  [2.71.0](https://github.com/kimai/kimai/releases/tag/2.71.0), which include several
  security fixes.
- `trusted_hosts` now takes plain host names: `homeassistant.local|kimai.example.com`
  matches those names exactly, and their subdomains. Values with escaped dots still work as
  before, but plain names are stricter; see the documentation.
- Password reset only works when `trusted_hosts` is set.
- Kimai turned off the old API passwords. Apps that use Kimai's API need an API token, made
  on the **API Access** tab of the user's profile.
- Export templates keep their column order in Kimai itself now, with drag and drop, so the
  export extras turn their own column order off. Nothing changes in how it works.

## 2.67.0.39

- New extra, export extras. Export templates now keep their column order: the form
  shows the columns in the order the export uses, and you can drag a column to move it.
  Before, opening and saving a template put its columns back in Kimai's own order.

## 2.67.0.38

- ODT templates: the extra now shows in Kimai's plugin list under **System** > **Plugins**.
  It already worked, but was missing from that list.

## 2.67.0.37

- ODT templates: upload templates in Kimai, on the new **ODT templates** page under
  **Invoices** > **Templates**, instead of copying them over Samba. Choose whether a template
  is for exports or invoices; the list below shows all ODT templates to download or delete.
  Kimai's own upload does not accept ODT files.

## 2.67.0.36

- New extra, ODT templates: exports and invoices from your own LibreOffice Writer documents.
  Each `.odt` file in the new `export` folder of the app's configuration folder appears in
  the **Export** menu of **My times** and **All times**, and exports the filtered records into
  your own layout. `.odt` files in the new `invoices` folder can be chosen as invoice
  documents. Both folders start with an example; see the documentation for the placeholders.
- Export and invoice templates now live in the app's configuration folder, so they are kept
  across updates and included in backups. Before, invoice documents uploaded in Kimai and
  Twig export templates were lost when the app was updated or rebuilt.

## 2.67.0.35

- Reporting extras: the quarterly views now sit between the monthly and yearly views in the
  reporting overview, instead of at the end of the list.
- Reporting extras: on the reporting overview, the icons of the weekly, monthly, quarterly and
  yearly views show a letter for their period, and the period in their name is bold.

## 2.67.0.34

- Quick start bar: pressing stop right after changing the running record's description,
  start time or other fields now saves those changes before stopping it. Before, the change
  could be lost, so the record kept its old description or start time. Changes saved in quick
  succession also arrive in order now, so an older one cannot overwrite a newer one.

## 2.67.0.33

- Quick start bar: a record started or stopped in another tab or window now shows up in the
  bar. Each tab checks every 30 seconds and when it comes back into view, and reloads when the
  running record changed, unless a dialog is open or something typed there is not saved yet.
- Timesheet extras: the filter menu on Kimai's lists closes on a click outside it, and has a
  **Close** button next to **Search**.

## 2.67.0.32

- Reporting extras: the hours in the legend under the doughnut chart on the user reports open
  the records they count, the same as the totals in the table. **Other** opens the records of
  all the projects it combines.
- Reporting extras: the table of the user reports sorts by customer or by total, both ways,
  with the **Customer** and **Total** headings. Projects and activities sort within their
  customer and project, and the choice is remembered in the browser.

## 2.67.0.31

- Reporting extras: **Quarterly view for one user** and **Quarterly view for all users**
  under **Reporting**, in the style of Kimai's yearly views with a column per month. The
  arrows next to the quarter step to the previous or next quarter. The quarterly view for one
  user gets the same charts as the other user reports, and the weekly, monthly and yearly
  views get a **Quarter** button next to **Week**, **Month** and **Year**.

## 2.67.0.30

- Quick start bar: the date moves on to the new day when the page stays open past midnight,
  for example overnight, so a start time or a record entered the next morning no longer
  lands on the day before. A date chosen by hand stays as it is.

## 2.67.0.29

- Inline timesheet editing: changing the start of a record whose end had moved to the next
  day, for example after typing an end before the start, now moves the end back to the
  start's day when it fits there. A record of 19:30 to 19:15 changed to start at 19:00 used
  to last 24:15 instead of 0:15.

## 2.67.0.28

- Quick start bar: the play button on each record is a white circle with a green play icon,
  the inverse of the running record's green button, and lifts further on hover.

## 2.67.0.27

- Reporting extras: the doughnut charts on the user reports, the summary report and the
  working hours widget show the total time in their centre.

## 2.67.0.26

- Quick start bar: the running record stands out in the record lists, tinted with the bar's
  green edge. A pulsing green play button takes the place of its play button and menu, and
  clicking the record scrolls up to the bar, where it can be changed.
- Quick start bar: a running record's time now ticks wherever it is shown, in the bar, the
  record lists and the dashboard, with a colon that blinks with the seconds. Kimai's own
  durations used to update only every ten seconds.
- Inline timesheet editing: the running record is no longer edited in the list; change it in
  the quick start bar, or with **Edit** in its menu when the bar is off.
- Quick start bar and inline timesheet editing: adding an activity with the **+** button now
  picks an existing activity of the project with that name instead of creating a second one.
- Inline timesheet editing: a record clicked while another one is being saved also opens when
  the click was on a column without a field.
- Security fixes from the [security audit](https://github.com/FaliseDotCom/ha-kimai/blob/main/.docs/audits/reports/2026-10-11-security-audit.md):
  - Reporting extras: the summary report no longer shows descriptions of team members' records
    on projects, customers or activities limited to teams you are not in. Their time still
    counts in the totals, as in Kimai's own reports.
  - Quick start bar and inline timesheet editing: a new tag is only saved together with its
    record, after Kimai accepted both. A refused change no longer leaves new tags behind, and
    tag names with characters Kimai does not allow are refused.
  - Quick start bar: in Kimai's **punch in/out** and **fixed start time** tracking modes, the
    bar no longer lets users enter a date, start or end time, or add finished records.
  - Quick start bar: changing and stopping the running record now need Kimai's permissions to
    edit and stop it. Without them, the bar shows the record read-only or without a stop
    button.
  - Quick start bar and reporting extras: a description or name containing `<!--<script>` no
    longer breaks the rest of the page.
  - Quick start bar: after a start or stop, the bar only returns to paths on this site; an
    address with a tab or other control character can no longer lead to another site.
  - Quick start bar and inline timesheet editing: a project created with a **+** button gets
    your teams when Kimai's **copy teams on create** setting is on, as in Kimai's own form.
  - Inline timesheet editing: error messages are shown as text, never as HTML.
  - Reporting extras: periods longer than two months are summed per month in the database,
    and each group in the summary report lists at most 50 descriptions, with one line for the
    rest, so reports over long periods stay quick.
  - Inline timesheet editing: a duration or break of more than a year is refused with a message
    instead of an error page.
  - Quick start bar and inline timesheet editing: one change creates at most 20 new tags.
  - Quick start bar and inline timesheet editing: when Kimai refuses a project created with a
    **+** button, the new customer for it is no longer kept.
  - Reporting extras: a report or dashboard address with a list where one value is expected,
    such as ?user[]=1, no longer shows an error page.
  - Reporting extras: the charts on the user reports show the same user as Kimai's table, also
    when a disabled user is asked for.
  - Short time entries: the script is no longer added to the two-factor login page, where it
    could not load.
  - Reporting extras: the charts of the dashboard widget also load for users without access to
    the reports.
  - All plugins: browsers now keep the plugins' scripts and stylesheets for a day instead of
    downloading them on every page.
  - Timesheet extras: collapsed days are remembered per user, so two accounts in one browser no
    longer share them. Days collapsed before this update open once.

## 2.67.0.25

- New **timesheet extras** plugin. With **Show daily stats in timesheet** turned on, the row
  with each day's total on **My times** and **All times** now sits at the top of the day
  instead of below it. Click it to collapse the day to just that row; a button next to the
  list's own buttons collapses or expands all days. The browser remembers which days are
  collapsed.

## 2.67.0.24

- Quick start bar: timer mode shows the date and start time again, so a timer can be started
  as running since an earlier time. Only the end time is left out.

## 2.67.0.23

- Quick start bar: switching to manual mode while a record runs no longer shows an empty
  bar. It shows the running record with an end time instead of the clock, and the ✓ button
  saves it as a finished record with the entered date, start and end time. A record started
  with a play button can now be given the times it actually took.

## 2.67.0.22

- Reporting extras: the working hours dashboard widget is now called **Your working hours by
  project per week**.
- Quick start bar: a **timer mode** and a **manual mode**, switched with two small icons next
  to the green button, as in Toggl Track. Timer mode starts a record now; manual mode adds a
  finished record from a date, start and end time, also while another record runs. In manual
  mode the play buttons on **My times** copy the record into the bar instead of starting it,
  so you can enter its date and times. The browser remembers the last mode.

## 2.67.0.21

- Reporting extras: a **Your working hours by project** dashboard widget, in the style of the
  report charts: hours per day stacked by project, a doughnut chart of the projects, and
  totals for today, the week, the month and the year that open the user reports. Add it
  under the dashboard's **Settings**, in place of Kimai's **My working hours**.
- Reporting extras: an **Hours overview** dashboard widget with today, this week, this month and
  this year under **My hours**, and, for users who may see other people's records, the same
  for everyone under **Everyone's hours**. Every card opens the matching report. It replaces
  Kimai's duration cards, whose titles do not say they count everyone's hours.
- Reporting extras: the icons of the dashboard's duration cards open the matching report:
  **Today**, **This week**, **This month** and **This year** (everyone's hours) the reports for
  all users, and the **My working hours ...** cards your own user reports.

## 2.67.0.20

- The quick start bar and reporting extras plugins get more distinctive folder names, so they
  cannot clash with other Kimai plugins: `QuickTimerBarBundle` and `ReportingGraphsBundle`.
  If you turned either off with `plugins/TimerBarBundle/.disabled` or
  `plugins/ReportingBundle/.disabled`, rename that folder; the old one can be removed. The
  **Show quick start bar** preference keeps its setting.
- Quick start bar and inline timesheet editing: **+** buttons next to the project and
  activity pickers add a new project (with a new or existing customer) or activity from just
  its name, and select it. Kimai's defaults apply; everything can be changed later.
- Inline timesheet editing: switching to another window or app, for example to take a
  screenshot, no longer saves and closes the record being edited.

## 2.67.0.19

- Rebuilds the app so installations that already showed 2.67.0.18 pick up the split of the
  UI improvements into **Short time entries** and **Inline timesheet editing** (see below).

## 2.67.0.18

- The UI improvements plugin is split in two: **Short time entries** (typing `945` for 9:45)
  and **Inline timesheet editing**. If you turned the UI improvements off with
  `plugins/UiImprovementsBundle/.disabled`, use `plugins/ShortTimeEntriesBundle/.disabled`
  and `plugins/InlineTimesheetEditBundle/.disabled` instead; the old folder can be removed.
  The **Edit records directly in the list** preference keeps its setting.
- Inline timesheet editing: clicking one of your own records on **My times** or **All times**
  now turns the whole record into fields. Tab moves between them, Enter or leaving the record
  saves all changes at once, and Escape cancels.
- Inline timesheet editing: clicking a record no longer opens Kimai's edit dialog, also for
  other users' records. Use **Edit** in the record's actions menu instead.

## 2.67.0.17

- UI improvements: your own records on **My times** and **All times** can be edited directly
  in the list. Click a date, time, duration, break, customer, project, activity, description,
  tags or billable cell to change it. An **Edit records directly in the list** preference
  turns this off per user.
- Quick start bar: always on its own row directly below the top bar, on every screen size,
  instead of inside the top navigation on wide screens.
- Quick start bar: date, start time and end time are always shown; the clock button is gone.
  No times start a timer now, a start time alone starts a timer from that time, and a start
  and end time add a finished record. The running record's date can be changed too.
- Quick start bar: a **Show quick start bar** preference lets each user turn the bar off and
  get Kimai's own start button back.
- Quick start bar: no longer appears a second time on **My times** after the entry table
  reloads, for example after filtering or adding a record.

## 2.67.0.16

- Quick start bar: a clock button switches to entering a start and end time (and date), to
  add a finished record instead of starting a timer. The choice is remembered.
- Quick start bar: the running record can be edited in the bar. Description, project,
  activity, tags, billable setting and start time are saved as soon as they change, and the
  list on **My times** updates with them.

## 2.67.0.15

- New plugin, **UI improvements**: times and durations can be typed in short form. `945`
  becomes 9:45 as a start or end time, and `10` becomes ten minutes as a duration. A plain
  number in a duration field now means minutes instead of hours.

## 2.67.0.14

- Weekly, monthly and yearly user reports: buttons next to the period picker switch to the
  other two views for the same user, for example **Week** and **Month** in the yearly view.

## 2.67.0.13

- The Graphs plugin is now called **Reporting extras** (`ReportingBundle`), since it covers
  more of Kimai's Reporting section than graphs. Nothing changes in how it works.
- If you turned the plugin off with `plugins/SummaryBundle/.disabled`, rename that folder to
  `plugins/ReportingBundle`; the old folder no longer has any effect.

## 2.67.0.12

- Weekly, monthly and yearly user reports: customer and project names link to their detail
  pages, for users who may view those pages.

## 2.67.0.11

- Graphs: on the weekly, monthly and yearly user reports, the bar chart and the doughnut chart
  with its legend are now the same height.

## 2.67.0.10

- Quick start bar: on phones and narrow windows it now sits directly below the top bar, above
  the page's own buttons and filters, instead of between those and the list.

## 2.67.0.9

- Quick start bar: on phones and narrow windows it now shows on every page, on its own row
  above the content, instead of only on the dashboard and **My times**. It replaces Kimai's
  own start button there too.

## 2.67.0.8

- Weekly, monthly and yearly user reports: projects are indented under their customer, and
  activities under their project, so the levels of the table are easier to tell apart.

## 2.67.0.7

- Graphs: short records stay visible. Bars have a minimum height and doughnut slices a
  minimum size; tooltips still show the exact time.
- Graphs: projects with near-identical colours, such as two projects that inherit the same
  customer colour, now get clearly different colours, with a small gap between segments.
- Graphs: the time axis shows hours and minutes (1:30) instead of decimal hours.
- Graphs: the user reports show a legend with each project's total, and charts with more
  than eight groups combine the smallest into "Other".

## 2.67.0.6

- Quick start bar: in the top navigation, the description field now takes all the width
  between the page title and the other buttons.

## 2.67.0.5

- The quick start bar now sits in the top navigation of every page on wide screens, in place
  of Kimai's own start button. On narrow screens it stays above the dashboard and
  **My times**, and Kimai's own button remains in the navigation.
- New: the weekly, monthly and yearly report for one user show a bar chart of the hours per
  day (or month), stacked by project, and a doughnut chart per project.

## 2.67.0.4

- Quick start bar: pick tags, and create new ones, before starting a record.
- Quick start bar: a billable toggle that follows Kimai's rule until you change it.
- **My times**: a continue button on every record starts a new record now with the same
  description, project, activity, tags and billable setting.

## 2.67.0.3

- New: a quick start bar on the dashboard and **My times**. Type what you are working
  on, pick a project and press start; recent descriptions are suggested and fill in their
  project and activity. A running record shows a live clock and a stop button.
- New: a summary report with graphs under **Reporting** > **Summary**, with totals, a bar
  chart per day or month, a doughnut chart and a breakdown per project, customer, activity
  or user, down to each description.
- New: `kimai-console` runs Kimai console commands inside the app. The previously
  documented `docker exec ... bin/console` command could not reach the database.

## 2.67.0.2

- Always stop Kimai before its database when the app stops, and log the shutdown once.

## 2.67.0.1

- Fix the app showing as starting forever in Home Assistant, with no Stop or Restart
  buttons. The app now reports itself as started once Kimai is ready to use.

## 2.67.0

First release.

- Kimai 2.67.0 with a bundled MariaDB 10.11 database.
- Creates the first administrator from the app options.
- Persistent data, plugins and `local.yaml` support through the app configuration folder.
- Uses the Home Assistant time zone as Kimai's default time zone.
- Optional email through any Symfony Mailer transport.
- Opens through **Open web UI**; English and Dutch option descriptions.
