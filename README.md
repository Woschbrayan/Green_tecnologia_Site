# Green Tecnologia Website

Institutional one-page website in Portuguese for Green Tecnologia, a company that builds software for public administration. It presents the company, its solutions, services and contact details.

![Home page](docs/home.jpg)

## Stack

HTML, CSS and JavaScript, with the AOS library for entrance animations.

## Run it

```bash
git clone https://github.com/Woschbrayan/Green_tecnologia_Site.git
cd Green_tecnologia_Site
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure

| Path | Contents |
|---|---|
| `index.html` | The page |
| `css/`, `js/` | Styles and behavior |
| `Img/` | Logos |

## Tests

```bash
node --test
```

The test checks that every local link, picture, script and stylesheet file used by the pages exists. It needs Node.js 22 and no packages. CI runs it on every pull request.
