const comparisons = document.querySelectorAll('.compare input');
for (const control of comparisons) {
  const update = () => {
    const value = Number(control.value);
    control.parentElement.style.setProperty('--split', value + '%');
    control.setAttribute('aria-valuetext', value + '% before, ' + (100 - value) + '% after');
  };
  control.addEventListener('input', update);
  update();
}

const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
const projectCount = document.querySelector('#project-count');
for (const button of filters) {
  button.addEventListener('click', () => {
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    let visible = 0;
    for (const project of projects) {
      project.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== project.dataset.category;
      if (!project.hidden) visible++;
    }
    projectCount.textContent = visible === 1 ? '1 comparison' : visible + ' comparisons';
  });
}
