const cards=document.querySelector('#cards');
function render(category){cards.replaceChildren();
                          projects.filter(p=>category==='All'||p.category===category).forEach(p=>{const card=document.createElement('article');
                                                                                                  for(const [tag,value] of [['h3',p.title],['small',p.category],['p',p.description]]){const el=document.createElement(tag);
                                                                                                                                                                                      el.textContent=value;card.append(el)}if (p.title === "GPA Calculator") {
  const btn = document.createElement("button");
  btn.textContent = "Try GPA Calculator";
  btn.style.cssText = "background:#166970;color:white;border:none;padding:12px 20px;border-radius:10px;cursor:pointer;";
  btn.onclick = () => {
    window.location.href = "gpa.html";
  };
  card.append(btn);
}
cards.append(card)})}document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-category]').forEach(x=>x.classList.remove('active'));
                                                                                                                                                                                                                                                                                                                                        b.classList.add('active');render(b.dataset.category)}));render('All');
document.body.classList.toggle('dark',localStorage.getItem('theme')==='dark');
document.querySelector('#theme').onclick=()=>{document.body.classList.toggle('dark');
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')};
document.querySelector('#greeting').textContent=new Date().getHours()<12?'Good morning!':"Let's explore my projects";
