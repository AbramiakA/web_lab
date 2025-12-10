const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const gems = [
    {
        id: 1,
        name: "Diamond",
        price: 10000,
        carats: 10,
        img: "/img/diamond.jpeg",
        description: "A beautiful diamond."
    },
    {
        id: 2,
        name: "Ruby",
        price: 5000,
        carats: 3,
        img: "/img/ruby.jpg",
        description: "A deep red ruby."
    },
    {
        id: 3,
        name: "Sapphire",
        price: 7000,
        carats: 4,
        img: "/img/sapfir.jpeg",
        description: "A stunning blue sapphire."
    },
    {
        id: 4,
        name: "Emerald",
        price: 8000,
        carats: 6,
        img: "/img/smaraht.jpg",
        description: "A vibrant green emerald."
    },
    {
        id: 5,
        name: "Amethyst",
        price: 4000,
        carats: 2,
        img: "/img/ametyst.jpg",
        description: "A striking purple amethyst."
    },
    {
        id: 6,
        name: "Topaz",
        price: 3000,
        carats: 1,
        img: "/img/topaz.jpg",
        description: "A brilliant blue topaz."
    },
    {
        id: 7,
        name: "Star Sapphire",
        price: 12000,
        carats: 8,
        img: "/img/sapfir.jpeg",
        description: "A rare star sapphire."
    },
    {
        id: 8,
        name: "Dark Emerald",
        price: 9000,
        carats: 7,
        img: "/img/smaraht.jpg",
        description: "A deep forest-green emerald."
    }
];

app.get('/gems', (req, res) => {
    const { q, price_lte, price_gte } = req.query;

    let result = gems;

    if (q) {
        result = result.filter(gem =>
            gem.name.toLowerCase().includes(q.toLowerCase())
        );
    }

    if (price_lte) {
        result = result.filter(gem => gem.price <= Number(price_lte));
    }

    if (price_gte) {
        result = result.filter(gem => gem.price >= Number(price_gte));
    }

    res.json(result);
});

app.get('/gems/:id', (req, res) => {
    const id = Number(req.params.id);

    const gem = gems.find(g => g.id === id);

    if (gem) {
        res.json(gem);
    } else {
        res.status(404).json({ message: "Not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running manually on http://localhost:${PORT}`);
});