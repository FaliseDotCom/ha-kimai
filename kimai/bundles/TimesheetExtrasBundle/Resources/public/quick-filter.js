/**
 * Quick filters on the record lists: the time range, customer and project next to the search
 * field, where a change applies right away. The time range is Kimai's own field, moved out of
 * its filter menu. Customer and project stay in the menu, and the toolbar shows a copy of each
 * that is kept the same in both directions. Only Kimai's own fields are submitted, so the
 * menu, the search button and the saved default search all keep working with one set of values.
 *
 * It runs before Kimai sets up its pickers (on the page's load event), so Kimai turns the
 * fields in the toolbar into its date range picker and select boxes as well.
 */

/**
 * Selector of Kimai's search form in the toolbar.
 *
 * @type {string}
 */
const FORM_SELECTOR = 'form.searchform';

/**
 * Selector of the search field group, which the quick filters follow.
 *
 * @type {string}
 */
const SEARCH_SELECTOR = '.inline-search';

/**
 * ID of the time range field, which moves to the toolbar.
 *
 * @type {string}
 */
const DATE_RANGE_ID = 'daterange';

/**
 * ID of the customer field.
 *
 * @type {string}
 */
const CUSTOMERS_ID = 'customers';

/**
 * ID of the project field.
 *
 * @type {string}
 */
const PROJECTS_ID = 'projects';

/**
 * IDs of the fields the toolbar shows a copy of, in the order they are shown.
 *
 * @type {Array<string>}
 */
const COPIED_IDS = [ CUSTOMERS_ID, PROJECTS_ID ];

/**
 * Prefix of the ID of a copied field.
 *
 * @type {string}
 */
const COPY_ID_PREFIX = 'quick-filter-';

/**
 * Attributes a copy does not take over: its name, so only Kimai's field is submitted, and the
 * settings that make Kimai load the options of the next field after a change.
 *
 * @type {Array<string>}
 */
const UNCOPIED_ATTRIBUTES = [ 'name', 'data-related-select', 'data-api-url', 'data-empty-url', 'data-reload' ];

/**
 * Event Kimai's select box listens to, to show changed options; its detail holds the values.
 *
 * @type {string}
 */
const RELOADED_EVENT = 'data-reloaded';

/**
 * Selector of the form row that holds a field in the filter menu.
 *
 * @type {string}
 */
const ROW_SELECTOR = '.row';

/**
 * ID of Kimai's hidden page number, which goes back to the first page on a new filter.
 *
 * @type {string}
 */
const PAGE_ID = 'page';

/**
 * Class of the bar that holds the quick filters.
 *
 * @type {string}
 */
const BAR_CLASS = 'timesheet-quick-filter';

/**
 * Class of the search form once it shows quick filters.
 *
 * @type {string}
 */
const FORM_CLASS = 'timesheet-quick-filter-form';

/**
 * Class of each quick filter in the bar.
 *
 * @type {string}
 */
const ITEM_CLASS = 'timesheet-quick-filter-item';

/**
 * Bootstrap's class that hides a label visually but keeps it for screen readers.
 *
 * @type {string}
 */
const HIDDEN_LABEL_CLASS = 'visually-hidden';

/**
 * Returns the part of a field that moves to the toolbar: the date range's input group, with
 * its button of preset periods, or the field itself.
 *
 * @param {HTMLElement} field The field.
 * @returns {HTMLElement}
 */
function getWidget( field )
{
  const group = field.closest( '.input-group' );

  return group && !group.matches( SEARCH_SELECTOR ) ? group : field;
}

/**
 * Moves one field with its label from the filter menu into the bar, and removes its now empty
 * row from the menu.
 *
 * @param {HTMLFormElement} form The search form.
 * @param {HTMLElement} field The field.
 * @param {HTMLElement} bar The bar of quick filters.
 * @returns {void}
 */
function moveField( form, field, bar )
{
  const row = field.closest( ROW_SELECTOR );
  const label = getLabel( form, field );
  bar.append( createItem( field.id, label, getWidget( field ) ) );
  row?.remove();
}

/**
 * Returns the label of a field.
 *
 * @param {HTMLFormElement} form The search form.
 * @param {HTMLElement} field The field.
 * @returns {?HTMLLabelElement}
 */
function getLabel( form, field )
{
  return form.querySelector( 'label[for="' + field.id + '"]' );
}

/**
 * Creates a quick filter, with its label kept for screen readers only.
 *
 * @param {string} name The ID of Kimai's field, which names the filter's class.
 * @param {?HTMLLabelElement} label The label of the filter.
 * @param {HTMLElement} widget The field, or the group that holds it.
 * @returns {HTMLDivElement}
 */
function createItem( name, label, widget )
{
  const item = document.createElement( 'div' );
  item.className = ITEM_CLASS + ' ' + BAR_CLASS + '-' + name;

  if ( label )
  {
    label.className = HIDDEN_LABEL_CLASS;
    item.append( label );
  }

  item.append( widget );

  return item;
}

/**
 * Returns the selected values of a select field.
 *
 * @param {HTMLSelectElement} select The select field.
 * @returns {Array<string>}
 */
function getValues( select )
{
  return [ ...select.selectedOptions ].map( ( option ) => option.value );
}

/**
 * Selects the given values in a select field, and shows them in its select box when Kimai has
 * set that up.
 *
 * @param {HTMLSelectElement} select The select field.
 * @param {Array<string>} values The values to select.
 * @returns {void}
 */
function setValues( select, values )
{
  for ( const option of select.options )
  {
    option.selected = values.includes( option.value );
  }

  select.dispatchEvent( new CustomEvent( RELOADED_EVENT, { detail: values } ) );
}

/**
 * Deselects the projects of customers that are not selected, as they would leave the list
 * empty. Without a selected customer, all projects stay.
 *
 * @param {HTMLFormElement} form The search form.
 * @returns {void}
 */
function dropOtherProjects( form )
{
  const customers = form.querySelector( '#' + CUSTOMERS_ID );
  const projects = form.querySelector( '#' + PROJECTS_ID );
  if ( !customers || !projects || customers.selectedOptions.length === 0 )
  {
    return;
  }

  const selected = getValues( customers );
  for ( const option of [ ...projects.selectedOptions ] )
  {
    option.selected = selected.includes( option.dataset.customer );
  }
}

/**
 * Adds a copy of a select field to the bar, and keeps the two the same: a choice in the copy is
 * applied right away, and a choice in the menu shows in the copy but, as for the menu's other
 * fields, waits for its search button.
 *
 * @param {HTMLFormElement} form The search form.
 * @param {HTMLSelectElement} field Kimai's field in the filter menu.
 * @param {HTMLElement} bar The bar of quick filters.
 * @returns {void}
 */
function copyField( form, field, bar )
{
  const copy = field.cloneNode( true );
  copy.id = COPY_ID_PREFIX + field.id;
  UNCOPIED_ATTRIBUTES.forEach( ( name ) => copy.removeAttribute( name ) );

  const label = getLabel( form, field )?.cloneNode( true ) ?? null;
  if ( label )
  {
    label.removeAttribute( 'id' );
    label.htmlFor = copy.id;

    // An empty select box shows its label as placeholder, so it is clear what it filters.
    if ( !copy.hasAttribute( 'placeholder' ) )
    {
      copy.setAttribute( 'placeholder', label.textContent.trim() );
    }
  }

  bar.append( createItem( field.id, label, copy ) );

  // Showing a choice in the other select box makes it report a change of its own.
  let syncing = false;
  const sync = ( update ) =>
  {
    if ( syncing )
    {
      return;
    }

    syncing = true;
    update();
    syncing = false;
  };

  copy.addEventListener( 'change', () => sync( () =>
  {
    const values = getValues( copy );
    for ( const option of field.options )
    {
      option.selected = values.includes( option.value );
    }

    if ( field.id === CUSTOMERS_ID )
    {
      dropOtherProjects( form );
    }

    submit( form );
  } ) );

  // Kimai also replaces the projects on offer after a choice of customer, and then reports a
  // change.
  field.addEventListener( 'change', () => sync( () =>
  {
    const values = getValues( field );
    copy.replaceChildren( ...field.cloneNode( true ).childNodes );
    setValues( copy, values );
  } ) );
}

/**
 * Applies the filters by submitting the search form, as Kimai's search button does, starting
 * again on the first page. Several change events of one choice are submitted once.
 *
 * @param {HTMLFormElement} form The search form.
 * @returns {void}
 */
function submit( form )
{
  if ( form.dataset.quickFilterSubmitting )
  {
    return;
  }

  form.dataset.quickFilterSubmitting = '1';
  const page = form.querySelector( 'input#' + PAGE_ID );
  if ( page )
  {
    page.value = '1';
  }

  window.setTimeout( () => form.requestSubmit(), 0 );
}

/**
 * Shows the time range, customer and project filters of the record list's search form in a bar
 * next to the search field.
 *
 * @returns {void}
 */
function init()
{
  const form = document.querySelector( FORM_SELECTOR );
  const search = form?.querySelector( SEARCH_SELECTOR );
  if ( !form || !search || form.querySelector( '.' + BAR_CLASS ) )
  {
    return;
  }

  const bar = document.createElement( 'div' );
  bar.className = BAR_CLASS;

  const dateRange = form.querySelector( '#' + DATE_RANGE_ID );
  if ( dateRange instanceof HTMLElement )
  {
    moveField( form, dateRange, bar );
    dateRange.addEventListener( 'change', () => submit( form ) );
  }

  for ( const id of COPIED_IDS )
  {
    const field = form.querySelector( '#' + id );
    if ( field instanceof HTMLSelectElement )
    {
      copyField( form, field, bar );
    }
  }

  if ( bar.childElementCount === 0 )
  {
    return;
  }

  search.after( bar );
  form.classList.add( FORM_CLASS );

  // A page restored with the browser's back button can be filtered again.
  window.addEventListener( 'pageshow', () => delete form.dataset.quickFilterSubmitting );
}

init();
