export function formatDate(date, locale, options){
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}
export function formatNumber(value, locale, options){
  return new Intl.NumberFormat(locale, options).format(value);
}
export function formatCurrency(value, locale, currency='USD'){
  return new Intl.NumberFormat(locale, { style:'currency', currency }).format(value);
}
export function relativeTime(fromDate, toDate = new Date(), locale = 'en'){
  const diff = Math.round((toDate - new Date(fromDate))/1000);
  const abs = Math.abs(diff);
  const units = [{u:'year',s:31536000},{u:'month',s:2592000},{u:'day',s:86400},{u:'hour',s:3600},{u:'minute',s:60},{u:'second',s:1}];
  for(const x of units){
    if(abs >= x.s){
      const v = Math.round(diff / x.s);
      return new Intl.RelativeTimeFormat(locale, { numeric:'auto' }).format(v, x.u);
    }
  }
  return new Intl.RelativeTimeFormat(locale, { numeric:'auto' }).format(0, 'second');
}
