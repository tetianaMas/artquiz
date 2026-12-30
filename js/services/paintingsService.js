const FOLDERS = {
  portrait: 'portraits',
  landscape: 'landscapes',
  'still-life': 'still-life',
  impressionism: 'impressionism',
  expressionism: 'expressionism',
  'avant-garde': 'avant-garde',
  renaissance: 'renaissance',
  romanticism: 'romanticism',
  baroque: 'baroque',
  'art-nouveau': 'art-nouveau',
  interior: 'interior',
  animals: 'animals',
};

const PAINTINGS_BY_CATEGORY = {
  portrait: [
    { name: 'Girl with a Pearl Earring', author: 'Johannes Vermeer', year: 1665 },
    { name: 'Mona Lisa', author: 'Leonardo da Vinci', year: 1503 },
    { name: 'The Arnolfini Portrait', author: 'Jan van Eyck', year: 1434 },
    { name: 'Self-Portrait with Thorn Necklace and Hummingbird', author: 'Frida Kahlo', year: 1940 },
    { name: 'Portrait of Adele Bloch-Bauer I', author: 'Gustav Klimt', year: 1907 },
    { name: 'Portrait of Pope Innocent X', author: 'Diego Velázquez', year: 1650 },
    { name: 'Portrait of a Cardinal', author: 'Raphael', year: 1511 },
    { name: "Whistler's Mother", author: 'James Abbott McNeill Whistler', year: 1871 },
    { name: 'Self-Portrait with Bandaged Ear', author: 'Vincent van Gogh', year: 1889 },
    { name: 'Madame X', author: 'John Singer Sargent', year: 1884 },
  ],
  landscape: [
    { name: 'The Monk by the Sea', author: 'Caspar David Friedrich', year: 1810 },
    { name: 'The Hay Wain', author: 'John Constable', year: 1821 },
    { name: 'The Fighting Temeraire', author: 'J. M. W. Turner', year: 1839 },
    { name: 'The Great Wave off Kanagawa', author: 'Katsushika Hokusai', year: 1831 },
    { name: 'The Oxbow', author: 'Thomas Cole', year: 1836 },
    { name: 'Hunters in the Snow', author: 'Pieter Bruegel the Elder', year: 1565 },
    { name: 'Seaport with the Embarkation of the Queen of Sheba', author: 'Claude Lorrain', year: 1648 },
    { name: 'Mont Sainte-Victoire', author: 'Paul Cézanne', year: 1904 },
    { name: 'Among the Sierra Nevada, California', author: 'Albert Bierstadt', year: 1868 },
    { name: 'The Grand Canal, Venice', author: 'Canaletto', year: 1738 },
  ],
  'still-life': [
    { name: 'Sunflowers', author: 'Vincent van Gogh', year: 1888 },
    { name: 'Still Life with Apples and Oranges', author: 'Paul Cézanne', year: 1899 },
    { name: 'Basket of Fruit', author: 'Caravaggio', year: 1599 },
    { name: 'Still Life with Flowers', author: 'Ambrosius Bosschaert', year: 1614 },
    { name: 'Still Life with Oysters', author: 'Willem Claesz. Heda', year: 1635 },
    { name: 'The Ray', author: 'Jean-Siméon Chardin', year: 1728 },
    { name: 'Still Life with Flowers and Fruit', author: 'Henri Fantin-Latour', year: 1866 },
    { name: 'Still Life with Quince, Cabbage, Melon and Cucumber', author: 'Juan Sánchez Cotán', year: 1602 },
    { name: 'Vase of Flowers', author: 'Rachel Ruysch', year: 1716 },
    { name: 'Still Life with Lobster', author: 'Jan Davidsz. de Heem', year: 1648 },
  ],
  impressionism: [
    { name: 'Impression, Sunrise', author: 'Claude Monet', year: 1872 },
    { name: 'Snow at Louveciennes', author: 'Alfred Sisley', year: 1878 },
    { name: 'Bal du moulin de la Galette', author: 'Pierre-Auguste Renoir', year: 1876 },
    { name: 'The Ballet Class', author: 'Edgar Degas', year: 1874 },
    { name: 'Paris Street; Rainy Day', author: 'Gustave Caillebotte', year: 1877 },
    { name: 'Water Lilies', author: 'Claude Monet', year: 1916 },
    { name: 'A Bar at the Folies-Bergère', author: 'Édouard Manet', year: 1882 },
    { name: 'Boulevard Montmartre at Night', author: 'Camille Pissarro', year: 1897 },
    { name: 'The Starry Night', author: 'Vincent van Gogh', year: 1889 },
    { name: 'Luncheon of the Boating Party', author: 'Pierre-Auguste Renoir', year: 1881 },
  ],
  expressionism: [
    { name: 'The Scream', author: 'Edvard Munch', year: 1893 },
    { name: 'Street, Berlin', author: 'Ernst Ludwig Kirchner', year: 1913 },
    { name: 'The Large Blue Horses', author: 'Franz Marc', year: 1911 },
    { name: 'Self-Portrait with Chinese Lantern Plant', author: 'Egon Schiele', year: 1912 },
    { name: 'The Night', author: 'Max Beckmann', year: 1919 },
    { name: 'Lady in a Green Jacket', author: 'August Macke', year: 1913 },
    { name: 'The Red Tower in Halle', author: 'Ernst Ludwig Kirchner', year: 1915 },
    { name: 'Fate of the Animals', author: 'Franz Marc', year: 1913 },
    { name: 'Four Trees', author: 'Egon Schiele', year: 1917 },
    { name: 'The Intrigue', author: 'James Ensor', year: 1890 },
  ],
  'avant-garde': [
    { name: 'Black Square', author: 'Kazimir Malevich', year: 1915 },
    { name: 'Counter-Composition V', author: 'Theo van Doesburg', year: 1924 },
    { name: 'Composition with Red, Blue and Yellow', author: 'Piet Mondrian', year: 1930 },
    { name: 'Portrait of Pablo Picasso', author: 'Juan Gris', year: 1912 },
    { name: 'Udnie (Young American Girl, The Dance)', author: 'Francis Picabia', year: 1913 },
    { name: 'The City', author: 'Fernand Léger', year: 1919 },
    { name: 'The Conquest of the Air', author: 'Roger de La Fresnaye', year: 1913 },
    { name: 'The City Rises', author: 'Umberto Boccioni', year: 1910 },
    { name: 'Harvest Threshing', author: 'Albert Gleizes', year: 1912 },
    { name: 'Simultaneous Windows on the City', author: 'Robert Delaunay', year: 1912 },
  ],
  renaissance: [
    { name: 'The Birth of Venus', author: 'Sandro Botticelli', year: 1485 },
    { name: 'The School of Athens', author: 'Raphael', year: 1511 },
    { name: 'The Creation of Adam', author: 'Michelangelo', year: 1512 },
    { name: 'The Last Supper', author: 'Leonardo da Vinci', year: 1498 },
    { name: 'Primavera', author: 'Sandro Botticelli', year: 1482 },
    { name: 'The Ambassadors', author: 'Hans Holbein the Younger', year: 1533 },
    { name: 'The Garden of Earthly Delights', author: 'Hieronymus Bosch', year: 1505 },
    { name: 'Melencolia I', author: 'Albrecht Dürer', year: 1514 },
    { name: 'Assumption of the Virgin', author: 'Titian', year: 1518 },
    { name: 'The Tower of Babel', author: 'Pieter Bruegel the Elder', year: 1563 },
  ],
  romanticism: [
    { name: 'Wanderer above the Sea of Fog', author: 'Caspar David Friedrich', year: 1818 },
    { name: 'Liberty Leading the People', author: 'Eugène Delacroix', year: 1830 },
    { name: 'The Raft of the Medusa', author: 'Théodore Géricault', year: 1819 },
    { name: 'The Third of May 1808', author: 'Francisco Goya', year: 1814 },
    { name: 'Rain, Steam and Speed', author: 'J. M. W. Turner', year: 1844 },
    { name: 'Salisbury Cathedral from the Meadows', author: 'John Constable', year: 1831 },
    { name: 'The Kiss', author: 'Francesco Hayez', year: 1859 },
    { name: 'The Great Day of His Wrath', author: 'John Martin', year: 1853 },
    { name: 'The Nightmare', author: 'Henry Fuseli', year: 1781 },
    { name: "Ville-d'Avray", author: 'Jean-Baptiste-Camille Corot', year: 1867 },
  ],
  baroque: [
    { name: 'The Calling of Saint Matthew', author: 'Caravaggio', year: 1600 },
    { name: 'The Night Watch', author: 'Rembrandt van Rijn', year: 1642 },
    { name: 'The Elevation of the Cross', author: 'Peter Paul Rubens', year: 1610 },
    { name: 'Las Meninas', author: 'Diego Velázquez', year: 1656 },
    { name: 'Judith Slaying Holofernes', author: 'Artemisia Gentileschi', year: 1620 },
    { name: 'View of Delft', author: 'Johannes Vermeer', year: 1661 },
    { name: 'Aurora', author: 'Guido Reni', year: 1614 },
    { name: 'The Laughing Cavalier', author: 'Frans Hals', year: 1624 },
    { name: 'The Fortune Teller', author: 'Georges de La Tour', year: 1630 },
    { name: 'Charles I at the Hunt', author: 'Anthony van Dyck', year: 1635 },
  ],
  'art-nouveau': [
    { name: 'The Kiss', author: 'Gustav Klimt', year: 1908 },
    { name: 'The Chosen One', author: 'Ferdinand Hodler', year: 1894 },
    { name: 'Zodiac', author: 'Alphonse Mucha', year: 1896 },
    { name: 'The Peacock Skirt', author: 'Aubrey Beardsley', year: 1893 },
    { name: 'At the Moulin Rouge', author: 'Henri de Toulouse-Lautrec', year: 1895 },
    { name: 'The Embrace', author: 'Egon Schiele', year: 1917 },
    { name: 'The Cyclops', author: 'Odilon Redon', year: 1914 },
    { name: 'The Three Brides', author: 'Jan Toorop', year: 1893 },
    { name: 'Caresses', author: 'Fernand Khnopff', year: 1896 },
    { name: 'Judith and the Head of Holofernes', author: 'Gustav Klimt', year: 1901 },
  ],
  interior: [
    { name: 'Bedroom in Arles', author: 'Vincent van Gogh', year: 1888 },
    { name: 'The Milkmaid', author: 'Johannes Vermeer', year: 1660 },
    { name: 'Interior (The Rape)', author: 'Edgar Degas', year: 1869 },
    { name: 'The Art of Painting', author: 'Johannes Vermeer', year: 1668 },
    { name: 'Interior with a Girl Reading', author: 'Vilhelm Hammershøi', year: 1898 },
    { name: 'The Dessert: Harmony in Red', author: 'Henri Matisse', year: 1908 },
    { name: 'The Night Café', author: 'Vincent van Gogh', year: 1888 },
    { name: 'A Home (Azalea)', author: 'Carl Larsson', year: 1906 },
    { name: 'Dining Room in the Country', author: 'Pierre Bonnard', year: 1913 },
    { name: "The Painter's Studio", author: 'Gustave Courbet', year: 1855 },
  ],
  animals: [
    { name: 'The Bull', author: 'Paulus Potter', year: 1647 },
    { name: 'Young Hare', author: 'Albrecht Dürer', year: 1502 },
    { name: 'The Goldfinch', author: 'Carel Fabritius', year: 1654 },
    { name: 'Whistlejacket', author: 'George Stubbs', year: 1762 },
    { name: 'Surprised!', author: 'Henri Rousseau', year: 1891 },
    { name: 'The Horse Fair', author: 'Rosa Bonheur', year: 1853 },
    { name: 'The Monarch of the Glen', author: 'Edwin Landseer', year: 1851 },
    { name: 'Two Cats (Blue and Yellow)', author: 'Franz Marc', year: 1912 },
    { name: 'Yellow Cow', author: 'Franz Marc', year: 1911 },
    { name: 'The Peaceable Kingdom', author: 'Edward Hicks', year: 1834 },
  ],
};

export class PaintingsService {
  constructor() {
    this.paintings = this.buildPaintingsList();
  }

  buildPaintingsList() {
    const result = [];

    Object.keys(PAINTINGS_BY_CATEGORY).forEach((categoryId) => {
      const folder = FOLDERS[categoryId];
      const list = PAINTINGS_BY_CATEGORY[categoryId];

      list.forEach((item, index) => {
        const number = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
        result.push({
          id: `${categoryId}-${index + 1}`,
          categoryId,
          name: item.name,
          author: item.author,
          year: item.year,
          image: `./assets/img/images/${folder}/${number}.webp`,
        });
      });
    });

    return result;
  }

  getPaintingsByCategory(categoryId) {
    return this.paintings.filter((painting) => painting.categoryId === categoryId);
  }

  shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[randomIndex];
      copy[randomIndex] = temp;
    }
    return copy;
  }

  generateQuestions(categoryId) {
    const roundPaintings = this.getPaintingsByCategory(categoryId);

    return roundPaintings.map((correctPainting) => {
      const wrongOptions = this.pickWrongOptions(correctPainting.author);
      const options = this.shuffle([correctPainting, ...wrongOptions]);
      const correctIndex = options.findIndex((item) => item.id === correctPainting.id);

      return {
        painting: correctPainting,
        correctIndex,
        options,
      };
    });
  }

  pickWrongOptions(correctAuthor) {
    const shuffled = this.shuffle(this.paintings);
    const wrongOptions = [];
    const usedAuthors = [correctAuthor];

    for (const candidate of shuffled) {
      if (!usedAuthors.includes(candidate.author)) {
        usedAuthors.push(candidate.author);
        wrongOptions.push(candidate);
      }
      if (wrongOptions.length === 3) {
        break;
      }
    }

    return wrongOptions;
  }
}
