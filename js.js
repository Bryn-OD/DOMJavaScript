
function showFilter() // this shows the filter by article stuff. checkboxes.
{
document.getElementById('filterContent').style.display = 'block';
document.getElementById('newContent').style.display = 'none';
}

function showAddNew() // shows the form for making a new article.
{
document.getElementById('newContent').style.display = 'block';
document.getElementById('filterContent').style.display = 'none';
}

function addNewArticle() // add new article.
{
// create a new element. Then add everything to the new element. Append to the article list
const art = document.createElement('article');

// do the radio buttons
if(document.getElementById('opinionRadio').checked)
{
art.classList.add('opinion');

const opSpan = document.createElement('span');
opSpan.classList.add('marker');
opSpan.textContent = 'Opinion';
art.appendChild(opSpan);
}
if(document.getElementById('recipeRadio').checked)
{
art.classList.add('recipe');

const ReSpan = document.createElement('span');
ReSpan.classList.add('marker');
ReSpan.textContent = 'Recipe';
art.appendChild(ReSpan);
}
if(document.getElementById('lifeRadio').checked)
{
art.classList.add('update');

const udateSpan = document.createElement('span');
udateSpan.classList.add('marker');
udateSpan.textContent = 'Update';
art.appendChild(udateSpan);
}

// append these
const header = document.createElement('h2');
header.textContent = document.getElementById('inputHeader').value;
art.appendChild(header);

const para = document.createElement('p');
para.textContent = document.getElementById('inputArticle').value;


// Then add to the articleList
art.id = 'newArt';
art.appendChild(header);
art.appendChild(para);

// radio = document.querySelector('input[name="articleType"]):checked;



document.getElementById('articleList').appendChild(art);



document.getElementById('newContent').style.display = 'none';

}

function filterArticles() // changing the look using the markers and checkboxes.
{
if(document.getElementById('opinionCheckbox').checked == false)
{
// hide opinion markers and class.
document.querySelectorAll('.opinion').forEach(el => el.style.display = 'none');
}
else
{
document.querySelectorAll('.opinion').forEach(el => el.style.display = 'block');
}

if(document.getElementById('recipeCheckbox').checked == false)
{
// hide recipe markers
document.querySelectorAll('.recipe').forEach(el => el.style.display = 'none');
}
else
{
document.querySelectorAll('.recipe').forEach(el => el.style.display = 'block');
}

if(document.getElementById('updateCheckbox').checked == false)
{
// hide update markers
document.querySelectorAll('.update').forEach(el => el.style.display = 'none');
}
else
{
document.querySelectorAll('.update').forEach(el => el.style.display = 'block');
}
}

