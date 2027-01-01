// Search, list links and reader navigation share the same ordered set of examples.
const Directory = (() => {
  const examples = GUIDE_INDEX.flatMap(group => group.examples.map(item => ({
    ...item, guide:group.slug, title:group.title
  })));
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const text = item => normalize([item.name,item.title,item.question,item.slug].join(' '));
  function filters() {
    const params = new URLSearchParams(location.search);
    const topic = params.get('topic');
    return {
      topic: GUIDE_INDEX.some(g => g.slug===topic) ? topic : '',
      q:(params.get('q') || '').slice(0,100)
    };
  }
  function match({topic='',q=''}={}) {
    const words = normalize(q).split(' ');
    return examples.filter(item => (!topic || item.guide===topic) &&
      words.every(word => text(item).includes(word)));
  }
  function query({topic,q}, values) {
    const params = new URLSearchParams(values);
    if (topic) params.set('topic',topic);
    if (q) params.set('q',q);
    return params.size ? '?'+params : '';
  }
  function home(filters, current) {
    return query(filters)+(current ? '#sample-'+current : '#examples');
  }
  function link(item,filters={}) {
    return item.guide+'/'+query(filters,{from:'examples'})+'#'+item.slug;
  }
  return {examples,filters,match,home,link};
})();
