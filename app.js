'use strict';
/* Menda — catálogo, gusto y recomendaciones.
   Todo dato externo (APIs, CSV) se escapa antes de entrar en el DOM. */
const KIND = {F:'Película', S:'Serie', M:'Álbum', B:'Libro', P:'Pódcast', D:'Documental'};
const KINDS = ['F','S','M','B','P','D'];
const COL = ['#8e3b46','#1f4e79','#2f6b57','#5b3f8c','#8a5a2b'];
const W = {love:2, like:1, seen:0, no:-1, hide:-2};
const PAGE = 60;

const CATALOG = `F|Parasite|2019|sátira,clase social,humor negro,tensión
F|The Square|2017|sátira,incomodidad,arte,clase social
F|Toni Erdmann|2016|incomodidad,familia,humor negro,trabajo
F|Synecdoche, New York|2008|filosofía,poco convencional,identidad,arte
F|Nightcrawler|2014|medios,tensión,sátira,obsesión
F|Spirited Away|2001|fantasía,identidad,asombro,familia
S|Nathan for You|2013|incomodidad,poco convencional,conducta humana,humor negro
S|Fleabag|2016|incomodidad,humor negro,familia,intimidad
S|Severance|2022|trabajo,identidad,misterio,filosofía
S|The Rehearsal|2022|poco convencional,conducta humana,incomodidad,identidad
D|The Act of Killing|2012|investigación,poco convencional,conducta humana,política
D|Man on Wire|2008|obsesión,asombro,tensión
D|The Thin Blue Line|1988|investigación,crimen,poco convencional
D|HyperNormalisation|2016|política,medios,filosofía
M|:OK Computer|1997|alienación,tecnología,melancolía|Radiohead
M|:To Pimp a Butterfly|2015|clase social,política,identidad|Kendrick Lamar
M|:EL MAL QUERER|2018|intimidad,identidad,arte,tradición|ROSALÍA
M|Currents Tame Impala|2015|identidad,melancolía,asombro
M|:Kind of Blue|1959|calma,arte,asombro|Miles Davis
B|The Stranger|1942|filosofía,alienación,crimen
B|In Cold Blood|1966|investigación,crimen,conducta humana
B|Nineteen Eighty-Four|1949|política,tecnología,medios,tensión
B|Ficciones|1944|poco convencional,filosofía,misterio,asombro
B|Never Let Me Go|2005|melancolía,identidad,tecnología,intimidad
B|Bullshit Jobs|2018|trabajo,clase social,sátira,conducta humana
P|:Serial|2014|investigación,crimen,misterio|Serial Productions & The New York Times
P|:Radiolab|2002|asombro,investigación,filosofía|WNYC Studios
P|:Search Engine|2023|tecnología,investigación,conducta humana|PJ Vogt
F|El espíritu de la colmena|1973|familia,fantasía,misterio
F|Cría cuervos|1976|familia,intimidad,política
F|Amanece, que no es poco|1989|humor negro,poco convencional,sátira
F|Mujeres al borde de un ataque de nervios|1988|humor negro,sátira,intimidad
F|Todo sobre mi madre|1999|familia,intimidad,identidad
F|Hable con ella|2002|intimidad,identidad,misterio
F|La mala educación|2004|identidad,misterio,crimen
F|Volver|2006|familia,intimidad,crimen
F|El laberinto del fauno|2006|fantasía,tensión,familia
F|Celda 211|2009|tensión,política,crimen
F|El reino|2018|política,crimen,tensión
F|Magical Girl|2014|tensión,crimen,poco convencional
F|Verano 1993|2017|familia,intimidad,melancolía
F|Alcarràs|2022|familia,trabajo,tradición
F|As bestas|2022|tensión,tradición,crimen
F|Ocho apellidos vascos|2014|humor negro,sátira,tradición
F|El día de la bestia|1995|humor negro,poco convencional,tensión
F|La comunidad|2000|humor negro,sátira,crimen
F|Los santos inocentes|1984|clase social,tradición,tensión
F|El verdugo|1963|humor negro,clase social,sátira
F|Bienvenido, Mister Marshall|1953|sátira,tradición,clase social
F|Viridiana|1961|sátira,filosofía,tradición
F|El ángel exterminador|1962|poco convencional,sátira,filosofía
F|Los olvidados|1950|clase social,crimen,tensión
F|Y tu mamá también|2001|intimidad,identidad,clase social
F|El secreto de sus ojos|2009|crimen,investigación,intimidad
F|Relatos salvajes|2014|humor negro,tensión,sátira
F|Nueve reinas|2000|crimen,humor negro,tensión
F|La historia oficial|1985|política,clase social,investigación
F|Amores perros|2000|crimen,tensión,clase social
F|Mar adentro|2004|intimidad,filosofía,familia
F|Biutiful|2010|clase social,melancolía,intimidad
F|Dolor y gloria|2019|identidad,intimidad,arte
F|Madres paralelas|2021|familia,política,intimidad
F|La isla mínima|2014|crimen,política,misterio
F|Tarde para la ira|2016|crimen,tensión,clase social
F|Que Dios nos perdone|2016|crimen,tensión,conducta humana
F|Abre los ojos|1997|identidad,misterio,tecnología
F|Los amantes del círculo polar|1998|intimidad,melancolía,misterio
F|El bola|2000|clase social,familia,tensión
F|Te doy mis ojos|2003|intimidad,tensión,clase social
F|Azuloscurocasinegro|2006|familia,clase social,intimidad
F|La trinchera infinita|2019|política,familia,tensión
F|Mientras dure la guerra|2019|política,tradición,tensión
F|El método|2005|trabajo,tensión,sátira
F|Balada triste de trompeta|2010|poco convencional,humor negro,tensión
F|Grupo 7|2012|crimen,tensión,política
F|No habrá paz para los malvados|2011|crimen,tensión,política
F|El desconocido|2015|tensión,crimen,familia
F|Cinco metros cuadrados|2011|clase social,intimidad,tensión
F|The Godfather|1972|familia,crimen,tradición
F|The Godfather Part II|1974|familia,crimen,identidad
F|Apocalypse Now|1979|tensión,política,obsesión
F|Taxi Driver|1976|alienación,obsesión,intimidad
F|Raging Bull|1980|obsesión,tensión,intimidad
F|Goodfellas|1990|crimen,clase social,obsesión
F|2001: A Space Odyssey|1968|tecnología,asombro,filosofía
F|A Clockwork Orange|1971|política,poco convencional,conducta humana
F|Barry Lyndon|1975|clase social,sátira,tradición
F|The Shining|1980|tensión,misterio,familia
F|Eyes Wide Shut|1999|intimidad,misterio,obsesión
F|Chinatown|1974|crimen,misterio,política
F|Rear Window|1954|tensión,misterio,medios
F|North by Northwest|1959|tensión,misterio,humor negro
F|Citizen Kane|1941|medios,obsesión,identidad
F|Some Like It Hot|1959|humor negro,sátira,identidad
F|The Apartment|1960|trabajo,intimidad,sátira
F|12 Angry Men|1957|tensión,conducta humana,clase social
F|To Kill a Mockingbird|1962|clase social,conducta humana,familia
F|Once Upon a Time in the West|1968|tensión,tradición,asombro
F|The Good, the Bad and the Ugly|1966|tensión,humor negro,tradición
F|Blade Runner|1982|tecnología,identidad,melancolía
F|Alien|1979|tensión,asombro,misterio
F|Mad Max: Fury Road|2015|tensión,asombro,política
F|Die Hard|1988|tensión,humor negro
F|Heat|1995|crimen,obsesión,tensión
F|Se7en|1995|crimen,misterio,tensión
F|Fight Club|1999|alienación,identidad,sátira
F|The Matrix|1999|tecnología,identidad,filosofía
F|Memento|2000|misterio,poco convencional,identidad
F|Inception|2010|misterio,tecnología,asombro
F|Interstellar|2014|asombro,tecnología,familia
F|Pulp Fiction|1994|crimen,humor negro,poco convencional
F|Reservoir Dogs|1992|crimen,tensión,humor negro
F|Jackie Brown|1997|crimen,humor negro,identidad
F|Kill Bill: Vol. 1|2003|tensión,arte,poco convencional
F|Inglourious Basterds|2009|tensión,humor negro,política
F|Once Upon a Time in Hollywood|2019|medios,melancolía,humor negro
F|No Country for Old Men|2007|tensión,crimen,filosofía
F|Fargo|1996|crimen,humor negro,tensión
F|The Big Lebowski|1998|humor negro,poco convencional,calma
F|Barton Fink|1991|arte,humor negro,alienación
F|A Serious Man|2009|filosofía,humor negro,familia
F|Inside Llewyn Davis|2013|melancolía,arte,trabajo
F|There Will Be Blood|2007|obsesión,política,tensión
F|Boogie Nights|1997|medios,clase social,obsesión
F|Phantom Thread|2017|arte,intimidad,obsesión
F|Punch-Drunk Love|2002|intimidad,melancolía,poco convencional
F|Blue Velvet|1986|misterio,poco convencional,tensión
F|Eraserhead|1977|poco convencional,tensión,alienación
F|In the Mood for Love|2000|intimidad,melancolía,arte
F|Chungking Express|1994|intimidad,melancolía,poco convencional
F|Fallen Angels|1995|alienación,intimidad,poco convencional
F|Oldboy|2003|tensión,crimen,poco convencional
F|Memories of Murder|2003|crimen,investigación,tensión
F|The Handmaiden|2016|intimidad,identidad,misterio
F|Decision to Leave|2022|misterio,intimidad,crimen
F|Poetry|2010|arte,familia,melancolía
F|Secret Sunshine|2007|melancolía,familia,filosofía
F|Still Walking|2008|familia,tradición,melancolía
F|Drive My Car|2021|intimidad,arte,melancolía
F|Perfect Days|2023|calma,trabajo,melancolía
F|Seven Samurai|1954|tensión,tradición,conducta humana
F|Rashomon|1950|misterio,poco convencional,conducta humana
F|Ikiru|1952|trabajo,filosofía,melancolía
F|Tokyo Story|1953|familia,tradición,melancolía
F|Late Spring|1949|familia,tradición,intimidad
F|Woman in the Dunes|1964|poco convencional,alienación,tensión
F|Kagemusha|1980|política,tradición,tensión
F|Princess Mononoke|1997|fantasía,política,tradición
F|My Neighbor Totoro|1988|familia,fantasía,calma
F|Grave of the Fireflies|1988|familia,tensión,melancolía
F|Ghost in the Shell|1995|tecnología,identidad,filosofía
F|Perfect Blue|1997|identidad,tensión,medios
F|Your Name|2016|intimidad,fantasía,asombro
F|Weathering with You|2019|intimidad,fantasía,asombro
F|The Wind Rises|2013|arte,trabajo,melancolía
F|The 400 Blows|1959|familia,identidad,melancolía
F|Le Samouraï|1967|crimen,calma,alienación
F|Rififi|1955|crimen,tensión,arte
F|Army of Shadows|1969|política,tensión,tradición
F|The Wages of Fear|1953|tensión,clase social,obsesión
F|Diabolique|1955|misterio,tensión,crimen
F|Playtime|1967|poco convencional,sátira,arte
F|Mon Oncle|1958|humor negro,sátira,tradición
F|The Discreet Charm of the Bourgeoisie|1972|sátira,poco convencional,clase social
F|Belle de Jour|1967|intimidad,identidad,poco convencional
F|Le Fabuleux Destin d'Amélie Poulain|2001|intimidad,asombro,fantasía
F|The Intouchables|2011|humor negro,clase social,intimidad
F|La Haine|1995|clase social,política,tensión
F|Portrait of a Lady on Fire|2019|intimidad,arte,identidad
F|Titane|2021|poco convencional,tensión,identidad
F|Enter the Void|2009|poco convencional,asombro,alienación
F|The City of Lost Children|1995|fantasía,poco convencional,misterio
F|Delicatessen|1991|humor negro,fantasía,sátira
F|Au Revoir les Enfants|1987|familia,política,intimidad
F|The Piano Teacher|2001|intimidad,obsesión,arte
F|Blue Is the Warmest Colour|2013|intimidad,identidad,melancolía
F|Amour|2012|intimidad,familia,melancolía
F|8½|1963|arte,poco convencional,identidad
F|La Dolce Vita|1960|medios,sátira,clase social
F|La Strada|1954|melancolía,tradición,intimidad
F|Nights of Cabiria|1957|melancolía,intimidad,tradición
F|Bicycle Thieves|1948|clase social,familia,tensión
F|Umberto D.|1952|clase social,melancolía,familia
F|The Leopard|1963|tradición,política,clase social
F|Investigation of a Citizen Above Suspicion|1970|política,crimen,sátira
F|The Conformist|1970|política,identidad,arte
F|Suspiria|1977|tensión,arte,poco convencional
F|Deep Red|1975|crimen,misterio,tensión
F|The Great Beauty|2013|arte,melancolía,sátira
F|Life Is Beautiful|1997|familia,humor negro,tensión
F|Il Divo|2008|política,crimen,sátira
F|A Special Day|1977|intimidad,política,familia
F|Nosferatu|1922|tensión,fantasía,misterio
F|The Cabinet of Dr. Caligari|1920|poco convencional,misterio,fantasía
F|Wings of Desire|1987|filosofía,melancolía,intimidad
F|Paris, Texas|1984|melancolía,alienación,intimidad
F|Aguirre, the Wrath of God|1972|obsesión,asombro,tensión
F|Fitzcarraldo|1982|obsesión,arte,asombro
F|The Lives of Others|2006|política,tensión,conducta humana
F|Good Bye, Lenin!|2003|humor negro,política,familia
F|Run Lola Run|1998|tensión,poco convencional,tecnología
F|The White Ribbon|2009|política,tradición,misterio
F|Another Round|2020|trabajo,intimidad,humor negro
F|Festen|1998|familia,tensión,poco convencional
F|The Seventh Seal|1957|filosofía,tradición,misterio
F|Scenes from a Marriage|1973|intimidad,familia,tensión
F|Cries and Whispers|1972|intimidad,familia,arte
F|Autumn Sonata|1978|familia,intimidad,arte
F|The Cranes Are Flying|1957|tensión,intimidad,política
F|Son of Saul|2015|tensión,política,arte
F|The Turin Horse|2011|poco convencional,melancolía,filosofía
F|Werckmeister Harmonies|2000|poco convencional,filosofía,misterio
F|The Long Good Friday|1980|crimen,política,tensión
F|Sexy Beast|2000|crimen,tensión,humor negro
F|Trainspotting|1996|alienación,clase social,humor negro
F|Shallow Grave|1994|crimen,humor negro,tensión
F|28 Days Later|2002|tensión,tecnología,misterio
F|Hot Fuzz|2007|humor negro,sátira,crimen
F|Shaun of the Dead|2004|humor negro,tensión,sátira
F|The Lobster|2015|sátira,poco convencional,intimidad
F|Kill List|2011|tensión,misterio,poco convencional
F|A Field in England|2013|poco convencional,misterio,arte
F|The Florida Project|2017|clase social,familia,intimidad
F|Frances Ha|2012|intimidad,identidad,humor negro
F|Marriage Story|2019|familia,intimidad,tensión
F|La La Land|2016|arte,melancolía,intimidad
F|Get Out|2017|tensión,sátira,clase social
F|Midsommar|2019|tensión,tradición,poco convencional
F|Everything Everywhere All at Once|2022|poco convencional,familia,asombro
F|Uncut Gems|2019|tensión,obsesión,crimen
F|Good Time|2017|tensión,crimen,alienación
F|Call Me by Your Name|2017|intimidad,identidad,arte
F|Aftersun|2022|familia,melancolía,intimidad
F|The Zone of Interest|2023|política,tensión,arte
F|Anatomy of a Fall|2023|crimen,familia,misterio
F|Snowpiercer|2013|clase social,tensión,tecnología
F|Okja|2017|sátira,clase social,familia
F|Children of Men|2006|política,tensión,asombro
F|The Lord of the Rings: The Fellowship of the Ring|2001|fantasía,asombro,tradición
F|The Lord of the Rings: The Return of the King|2003|fantasía,tensión,asombro
F|Harry Potter and the Prisoner of Azkaban|2004|fantasía,familia,misterio
F|The Social Network|2010|tecnología,trabajo,medios
F|Moneyball|2011|trabajo,obsesión,investigación
F|All the President's Men|1976|investigación,medios,política
F|Michael Clayton|2007|trabajo,crimen,tensión
F|Margin Call|2011|trabajo,clase social,tensión
F|The Big Short|2015|sátira,clase social,trabajo
F|Glengarry Glen Ross|1992|trabajo,tensión,sátira
F|Broadcast News|1987|medios,trabajo,intimidad
F|Being John Malkovich|1999|poco convencional,identidad,arte
F|Eternal Sunshine of the Spotless Mind|2004|intimidad,identidad,melancolía
F|The Truman Show|1998|medios,identidad,sátira
F|Gone Girl|2014|medios,crimen,misterio
F|Sicario|2015|tensión,política,crimen
F|Nocturnal Animals|2016|arte,tensión,intimidad
F|American Psycho|2000|sátira,identidad,crimen
F|Donnie Darko|2001|poco convencional,misterio,identidad
F|Requiem for a Dream|2000|obsesión,alienación,tensión
F|Boyhood|2014|familia,melancolía,identidad
F|Before Sunrise|1995|intimidad,melancolía,arte
F|Before Sunset|2004|intimidad,melancolía,arte
F|Before Midnight|2013|intimidad,familia,tensión
F|Lost in Translation|2003|alienación,intimidad,melancolía
F|Moonrise Kingdom|2012|fantasía,familia,humor negro
F|The Grand Budapest Hotel|2014|humor negro,arte,sátira
F|The Royal Tenenbaums|2001|familia,humor negro,melancolía
F|Asteroid City|2023|poco convencional,arte,medios
F|Toy Story|1995|familia,asombro,identidad
F|Finding Nemo|2003|familia,asombro,tensión
F|The Incredibles|2004|familia,tensión,humor negro
F|Inside Out|2015|identidad,familia,filosofía
F|Shrek|2001|sátira,fantasía,humor negro
F|The Lion King|1994|familia,tradición,tensión
F|Spider-Man: Into the Spider-Verse|2018|identidad,asombro,familia
F|Waltz with Bashir|2008|política,tensión,arte
F|The Triplets of Belleville|2003|poco convencional,humor negro,arte
F|Elite Squad|2007|crimen,política,tensión
F|Bacurau|2019|política,poco convencional,tensión
F|A Separation|2011|familia,clase social,tensión
F|About Elly|2009|misterio,familia,tensión
F|Taste of Cherry|1997|filosofía,calma,melancolía
F|The Wind Will Carry Us|1999|calma,filosofía,tradición
F|Theeb|2014|tensión,tradición,asombro
F|Wadjda|2012|familia,tradición,identidad
F|Paradise Now|2005|política,tensión,intimidad
F|Incendies|2010|familia,política,tensión
F|Mommy|2014|familia,intimidad,tensión
F|Laurence Anyways|2012|identidad,intimidad,arte
F|C.R.A.Z.Y.|2005|familia,identidad,tradición
F|4 Months, 3 Weeks and 2 Days|2007|tensión,política,intimidad
F|The Death of Mr. Lazarescu|2005|clase social,humor negro,melancolía
F|Sieranevada|2016|familia,humor negro,poco convencional
F|Tokyo Godfathers|2003|familia,humor negro,calma
F|Millennium Actress|2001|arte,melancolía,medios
F|Wolf Children|2012|familia,fantasía,melancolía
F|The Tale of the Princess Kaguya|2013|tradición,fantasía,arte
F|Only Yesterday|1991|melancolía,intimidad,tradición
F|Kiki's Delivery Service|1989|familia,calma,fantasía
F|Whisper of the Heart|1995|arte,intimidad,melancolía
F|The Boy and the Heron|2023|fantasía,familia,misterio
F|Suzume|2022|asombro,intimidad,fantasía
F|Tampopo|1985|humor negro,tradición,arte
S|The Sopranos|1999|familia,crimen,conducta humana
S|The Wire|2002|crimen,clase social,política
S|Breaking Bad|2008|crimen,tensión,identidad
S|Better Call Saul|2015|crimen,trabajo,identidad
S|Mad Men|2007|trabajo,identidad,medios
S|The Leftovers|2014|filosofía,misterio,melancolía
S|Lost|2004|misterio,asombro,poco convencional
S|Deadwood|2004|tradición,política,tensión
S|Rome|2005|política,tradición,tensión
S|The Shield|2002|crimen,política,tensión
S|Six Feet Under|2001|familia,intimidad,filosofía
S|Oz|1997|tensión,conducta humana,clase social
S|Homicide: Life on the Street|1993|crimen,investigación,conducta humana
S|Twin Peaks|1990|misterio,poco convencional,humor negro
S|The X-Files|1993|misterio,tecnología,poco convencional
S|Fringe|2008|tecnología,misterio,asombro
S|Battlestar Galactica|2004|tecnología,política,tensión
S|Star Trek: The Next Generation|1987|tecnología,filosofía,asombro
S|The Twilight Zone|1959|poco convencional,filosofía,misterio
S|Black Mirror|2011|tecnología,sátira,tensión
S|Succession|2018|familia,trabajo,sátira
S|Barry|2018|crimen,humor negro,identidad
S|Killing Eve|2018|tensión,identidad,humor negro
S|The Crown|2016|política,tradición,medios
S|Chernobyl|2019|política,tensión,investigación
S|The Terror|2018|tensión,misterio,asombro
S|Mindhunter|2017|crimen,investigación,conducta humana
S|True Detective|2014|crimen,misterio,filosofía
S|Sharp Objects|2018|familia,misterio,intimidad
S|Big Little Lies|2017|familia,misterio,clase social
S|The Night Of|2016|crimen,política,tensión
S|Ozark|2017|crimen,familia,tensión
S|Narcos|2015|crimen,política,medios
S|Peaky Blinders|2013|crimen,familia,tradición
S|Sherlock|2010|misterio,investigación,humor negro
S|Luther|2010|crimen,tensión,conducta humana
S|Broadchurch|2013|crimen,investigación,intimidad
S|Happy Valley|2014|crimen,tensión,clase social
S|Line of Duty|2012|crimen,investigación,tensión
S|Bodyguard|2018|tensión,política,crimen
S|Slow Horses|2022|trabajo,sátira,tensión
S|The Thick of It|2005|política,sátira,trabajo
S|Veep|2012|política,sátira,humor negro
S|Yes Minister|1980|política,sátira,trabajo
S|Blackadder|1983|humor negro,sátira,tradición
S|Fawlty Towers|1975|humor negro,trabajo,incomodidad
S|The Office (US)|2005|trabajo,incomodidad,humor negro
S|Parks and Recreation|2009|trabajo,sátira,calma
S|Community|2009|humor negro,poco convencional,familia
S|30 Rock|2006|medios,sátira,trabajo
S|Arrested Development|2003|familia,sátira,humor negro
S|Curb Your Enthusiasm|2000|incomodidad,humor negro,sátira
S|Seinfeld|1989|humor negro,incomodidad,conducta humana
S|It's Always Sunny in Philadelphia|2005|humor negro,poco convencional,conducta humana
S|Atlanta|2016|clase social,humor negro,identidad
S|Girls|2012|intimidad,identidad,incomodidad
S|Insecure|2016|intimidad,identidad,humor negro
S|Master of None|2015|intimidad,identidad,incomodidad
S|BoJack Horseman|2014|melancolía,identidad,medios
S|Rick and Morty|2013|poco convencional,sátira,tecnología
S|South Park|1997|sátira,poco convencional,medios
S|The Simpsons|1989|sátira,familia,humor negro
S|Futurama|1999|tecnología,sátira,humor negro
S|Gravity Falls|2012|misterio,familia,humor negro
S|Over the Garden Wall|2014|fantasía,misterio,calma
S|Cowboy Bebop|1998|alienación,arte,melancolía
S|Neon Genesis Evangelion|1995|identidad,tecnología,filosofía
S|Serial Experiments Lain|1998|tecnología,alienación,poco convencional
S|Monster|2004|crimen,misterio,conducta humana
S|Fullmetal Alchemist: Brotherhood|2009|familia,asombro,tradición
S|Attack on Titan|2013|tensión,política,asombro
S|Vinland Saga|2019|tradición,tensión,identidad
S|Dark|2017|misterio,tecnología,familia
S|Babylon Berlin|2017|política,tradición,misterio
S|Deutschland 83|2015|política,tensión,tradición
S|Borgen|2010|política,trabajo,sátira
S|Occupied|2015|política,tensión,tradición
S|La casa de papel|2017|crimen,tensión,clase social
S|Élite|2018|clase social,misterio,intimidad
S|Vis a vis|2015|tensión,clase social,intimidad
S|El ministerio del tiempo|2015|tradición,humor negro,asombro
S|Cuéntame cómo pasó|2001|familia,tradición,política
S|Aquí no hay quien viva|2003|humor negro,sátira,clase social
S|Crematorio|2011|política,crimen,clase social
S|Antidisturbios|2020|tensión,política,clase social
S|Patria|2020|política,familia,tensión
S|Veneno|2020|identidad,medios,intimidad
S|Paquita Salas|2016|medios,sátira,humor negro
S|Machos Alfa|2022|sátira,intimidad,humor negro
S|La que se avecina|2007|humor negro,sátira,clase social
S|Fariña|2018|crimen,medios,política
S|The Bear|2022|trabajo,familia,tensión
S|Silo|2023|misterio,tecnología,clase social
S|Beef|2023|tensión,humor negro,clase social
S|Station Eleven|2021|arte,melancolía,asombro
S|How To with John Wilson|2020|poco convencional,conducta humana,medios
S|Documentary Now!|2015|sátira,medios,humor negro
S|I Think You Should Leave|2019|incomodidad,poco convencional,humor negro
S|Detectorists|2014|calma,humor negro,tradición
S|This Country|2017|incomodidad,clase social,humor negro
S|Catastrophe|2015|intimidad,humor negro,incomodidad
S|Normal People|2020|intimidad,melancolía,identidad
S|Sex Education|2019|intimidad,humor negro,identidad
S|Euphoria|2019|identidad,tensión,intimidad
S|The Young Pope|2016|política,filosofía,arte
S|My Brilliant Friend|2018|intimidad,clase social,arte
S|Gomorrah|2014|crimen,clase social,tensión
S|ZeroZeroZero|2019|crimen,tensión,política
S|The Haunting of Hill House|2018|familia,misterio,tensión
S|Midnight Mass|2021|filosofía,misterio,tensión
S|The Fall|2013|crimen,tensión,conducta humana
S|Top of the Lake|2013|crimen,misterio,intimidad
S|Rectify|2013|melancolía,familia,filosofía
S|The Americans|2013|política,tensión,familia
S|Homeland|2011|tensión,política,identidad
S|24|2001|tensión,política,tecnología
S|The West Wing|1999|política,trabajo,filosofía
S|Band of Brothers|2001|tensión,tradición,conducta humana
S|Generation Kill|2008|tensión,política,conducta humana
S|The Pacific|2010|tensión,tradición,conducta humana
D|The Mechanical Universe|1985|tecnología,filosofía,asombro
D|Chef's Table|2015|arte,trabajo,obsesión
D|Ugly Delicious|2018|tradición,investigación,arte
D|Somebody Feed Phil|2018|calma,asombro,tradición
D|Anthony Bourdain: Parts Unknown|2013|tradición,investigación,conducta humana
D|Free Solo|2018|obsesión,asombro,tensión
M|The Dark Side of the Moon Pink Floyd|1973|alienación,asombro,melancolía
M|:Wish You Were Here|1975|melancolía,alienación,arte|Pink Floyd
M|:The Wall|1979|alienación,arte,política|Pink Floyd
M|Abbey Road The Beatles|1969|arte,calma,tradición
M|:Sgt. Pepper's Lonely Hearts Club Band|1967|poco convencional,arte,asombro|The Beatles
M|:Highway 61 Revisited|1965|poco convencional,política,arte|Bob Dylan
M|:Blood On the Tracks|1975|melancolía,intimidad,identidad|Bob Dylan
M|:What's Going On|1971|política,clase social,arte|Marvin Gaye
M|:Innervisions|1973|arte,identidad,asombro|Stevie Wonder
M|:Songs In The Key Of Life|1976|arte,asombro,familia|Stevie Wonder
M|:A Love Supreme|1965|arte,filosofía,asombro|John Coltrane
M|Giant Steps John Coltrane|1960|arte,tensión,asombro
M|:Bitches Brew|1970|poco convencional,arte,tensión|Miles Davis
M|:In a Silent Way|1969|calma,arte,asombro|Miles Davis
M|The Köln Concert Keith Jarrett|1975|calma,arte,intimidad
M|:Head Hunters|1973|arte,asombro,calma|Herbie Hancock
M|:The Black Saint and the Sinner Lady|1963|arte,tensión,filosofía|Charles Mingus
M|:Astral Weeks|1968|melancolía,asombro,intimidad|Van Morrison
M|Sunday at the Village Vanguard Bill Evans|1961|calma,arte,intimidad
M|:Such Sweet Thunder|1957|arte,tradición,humor negro|Duke Ellington
M|:Pastel Blues|1965|melancolía,intimidad,tradición|Nina Simone
M|Otis Blue Otis Redding|1965|intimidad,arte,tradición
M|:I Never Loved a Man the Way I Love You|1967|intimidad,arte,identidad|Aretha Franklin
M|London Calling The Clash|1979|política,tensión,clase social
M|Never Mind the Bollocks, Here's the Sex Pistols Sex Pistols|1977|tensión,sátira,política
M|Unknown Pleasures Joy Division|1979|alienación,melancolía,tensión
M|:The Queen Is Dead|1986|humor negro,melancolía,sátira|The Smiths
M|:Hatful of Hollow|1984|melancolía,intimidad,humor negro|The Smiths
M|Automatic for the People R.E.M.|1992|melancolía,intimidad,arte
M|Nevermind Nirvana|1991|alienación,tensión,identidad
M|In Utero Nirvana|1993|tensión,alienación,identidad
M|:Kid A|2000|tecnología,alienación,poco convencional|Radiohead
M|:In Rainbows|2007|intimidad,melancolía,arte|Radiohead
M|:A Moon Shaped Pool|2016|melancolía,alienación,arte|Radiohead
M|Heaven or Las Vegas Cocteau Twins|1990|asombro,arte,calma
M|:Spiderland|1991|tensión,alienación,poco convencional|Slint
M|:Ágætis Byrjun|1999|asombro,calma,arte|Sigur Rós
M|Homogenic Björk|1997|poco convencional,arte,identidad
M|:Vespertine|2001|intimidad,arte,calma|Björk
M|Blue Lines Massive Attack|1991|calma,intimidad,arte
M|:Maxinquaye|1995|alienación,tensión,intimidad|Tricky
M|:Selected Ambient Works 85-92|1992|calma,tecnología,asombro|Aphex Twin
M|:Richard D. James Album|1996|tecnología,poco convencional,tensión|Aphex Twin
M|:Syro|2014|tecnología,poco convencional,arte|Aphex Twin
M|:Another Green World|1975|arte,asombro,calma|Brian Eno
M|Station to Station David Bowie|1976|arte,alienación,tensión
M|The Rise and Fall of Ziggy Stardust and the Spiders from Mars David Bowie|1972|fantasía,arte,identidad
M|:Hounds of Love|1985|arte,poco convencional,intimidad|Kate Bush
M|:Purple Rain|1984|arte,identidad,asombro|Prince & The Revolution
M|:Sign O' The Times|1987|arte,poco convencional,identidad|Prince
M|:Off the Wall|1979|arte,calma,asombro|Michael Jackson
M|:Back to Black|2006|melancolía,intimidad,tradición|Amy Winehouse
M|:good kid, m.A.A.d city|2012|clase social,crimen,identidad|Kendrick Lamar
M|:DAMN.|2017|política,identidad,tensión|Kendrick Lamar
M|:My Beautiful Dark Twisted Fantasy|2010|arte,identidad,asombro|Kanye West
M|:The College Dropout|2004|arte,identidad,humor negro|Kanye West
M|:The Miseducation of Lauryn Hill|1998|identidad,familia,arte|Lauryn Hill
M|:MTV Unplugged No. 2.0|2002|intimidad,arte,filosofía|Lauryn Hill
M|:Illmatic|1994|crimen,clase social,identidad|Nas
M|Enter the Wu-Tang (36 Chambers) Wu-Tang Clan|1993|crimen,arte,tensión
M|:Aquemini|1998|arte,poco convencional,identidad|Outkast
M|:The Marshall Mathers LP|2000|tensión,humor negro,identidad|Eminem
M|Channel Orange Frank Ocean|2012|intimidad,melancolía,arte
M|:Demon Days|2005|sátira,tecnología,medios|Gorillaz
M|:The Suburbs|2010|melancolía,familia,clase social|Arcade Fire
M|Is This It The Strokes|2001|calma,identidad,arte
M|The Lonesome Crowded West Modest Mouse|1997|alienación,melancolía,poco convencional
M|Pinkerton Weezer|1996|intimidad,incomodidad,melancolía
M|Weezer (Blue Album) Weezer|1994|calma,humor negro,arte
M|:Either/Or|1997|melancolía,intimidad,arte|Elliott Smith
M|Carrie & Lowell Sufjan Stevens|2015|melancolía,familia,intimidad
M|For Emma, Forever Ago Bon Iver|2007|melancolía,calma,intimidad
M|Yankee Hotel Foxtrot Wilco|2002|poco convencional,melancolía,arte
M|:The Magnolia Electric Co.|2003|melancolía,intimidad,tradición|Songs: Ohia
M|:Fleet Foxes|2008|tradición,calma,asombro|Fleet Foxes
M|Helplessness Blues Fleet Foxes|2011|melancolía,tradición,identidad
M|:I'm Wide Awake, It's Morning|2005|política,melancolía,intimidad|Bright Eyes
M|:The Glow, Pt. 2|2001|poco convencional,asombro,melancolía|The Microphones
M|:Have One On Me|2010|arte,tradición,intimidad|Joanna Newsom
M|To Be Kind Swans|2014|tensión,poco convencional,arte
M|:Untrue|2007|alienación,melancolía,tecnología|Burial
M|:Untilted|2005|tecnología,poco convencional,tensión|Autechre
M|:Cosmogramma|2010|poco convencional,asombro,tecnología|Flying Lotus
M|:There Is Love in You|2010|calma,arte,intimidad|Four Tet
M|Play Moby|1999|calma,medios,melancolía
M|:Moon Safari|1998|calma,asombro,intimidad|Air
M|Premiers Symptômes Air|1997|calma,arte,asombro
M|:Random Access Memories|2013|arte,asombro,medios|Daft Punk
M|Alive 2007 Daft Punk|2007|asombro,arte,tecnología
M|:Hurry up, We're Dreaming|2011|asombro,melancolía,arte|M83
M|The Fat of the Land The Prodigy|1997|tensión,tecnología,arte
M|Fever Ray Fever Ray|2009|poco convencional,alienación,arte
M|:Silent Shout|2006|tecnología,poco convencional,alienación|The Knife
M|The xx The xx|2009|intimidad,calma,melancolía
M|In Colour Jamie xx|2015|arte,calma,melancolía
M|In Waves Jamie xx|2024|calma,arte,melancolía
M|Stranger in the Alps Phoebe Bridgers|2017|melancolía,intimidad,arte
M|Pure Heroine Lorde|2013|identidad,melancolía,arte
M|:evermore|2020|melancolía,tradición,intimidad|Taylor Swift
M|Un Verano Sin Ti Bad Bunny|2022|calma,arte,asombro
M|YHLQMDLG Bad Bunny|2020|arte,identidad,calma
M|Motomami Rosalía|2022|poco convencional,arte,identidad
M|El Madrileño C. Tangana|2021|tradición,arte,intimidad
M|:Una Semana en el Motor de un Autobús|1998|melancolía,arte,identidad|Los Planetas
M|Descanso Dominical Mecano|1988|arte,melancolía,calma
M|:Bailar en la cueva|2014|arte,identidad,calma|Jorge Drexler
M|Revés/Yo Soy Café Tacvba|1999|arte,poco convencional,asombro
M|:Signos|1986|arte,tensión,identidad|Soda Stereo
M|:Bocanada|1999|arte,melancolía,asombro|Gustavo Cerati
M|:El Amor Después del Amor|1992|intimidad,arte,calma|Fito Páez
M|:Al Final de Este Viaje...|1978|política,arte,intimidad|Silvio Rodríguez
M|Mañana Será Bonito Karol G|2023|calma,arte,identidad
M|Fijación Oral, Vol. 1 Shakira|2005|arte,identidad,calma
M|:Limón y Sal|2006|intimidad,arte,calma|Julieta Venegas
M|:Hasta la Raíz|2015|tradición,intimidad,arte|Natalia Lafourcade
M|:Entren los Que Quieran|2010|política,sátira,clase social|Calle 13
M|:Residente|2017|política,identidad,arte|Residente
M|Libertinaje Bersuit Vergarabat|1998|tensión,sátira,clase social
M|MAGDALENE FKA twigs|2019|intimidad,arte,identidad
M|LP1 FKA twigs|2014|intimidad,poco convencional,arte
M|Overgrown James Blake|2013|intimidad,calma,melancolía
M|:OIL OF EVERY PEARL'S UN-INSIDES|2018|poco convencional,tecnología,arte|SOPHIE
M|Art Angels Grimes|2015|arte,poco convencional,asombro
M|:WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?|2019|melancolía,alienación,arte|Billie Eilish
M|Sometimes I Might Be Introvert Little Simz|2021|identidad,arte,política
M|NO THANK YOU Little Simz|2022|arte,identidad,política
B|Cien años de soledad|1967|familia,tradición,asombro
B|El amor en los tiempos del cólera|1985|intimidad,melancolía,tradición
B|Crónica de una muerte anunciada|1981|crimen,conducta humana,tradición
B|El otoño del patriarca|1975|política,poco convencional,tradición
B|Rayuela|1963|poco convencional,intimidad,filosofía
B|Bestiario|1951|poco convencional,misterio,humor negro
B|La casa verde|1966|poco convencional,tradición,política
B|Conversación en La Catedral|1969|política,clase social,conducta humana
B|La ciudad y los perros|1963|tensión,clase social,identidad
B|Pedro Páramo|1955|misterio,tradición,familia
B|El llano en llamas|1953|clase social,tradición,tensión
B|La muerte de Artemio Cruz|1962|política,identidad,tradición
B|Aura|1962|misterio,fantasía,intimidad
B|Los detectives salvajes|1998|arte,poco convencional,identidad
B|2666|2004|crimen,misterio,arte
B|Amuleto|1999|política,poco convencional,melancolía
B|Nocturno de Chile|2000|política,humor negro,arte
B|Estrella distante|1996|política,arte,misterio
B|La literatura nazi en América|1996|sátira,poco convencional,medios
B|El gaucho insufrible|2003|humor negro,poco convencional,melancolía
B|El Aleph|1949|poco convencional,filosofía,asombro
B|El informe de Brodie|1970|poco convencional,crimen,filosofía
B|Historia universal de la infamia|1935|crimen,humor negro,poco convencional
B|Libro de arena|1975|poco convencional,misterio,filosofía
B|Sobre héroes y tumbas|1961|política,familia,misterio
B|El túnel|1948|crimen,obsesión,alienación
B|La invención de Morel|1940|poco convencional,misterio,fantasía
B|Santa Evita|1995|política,medios,misterio
B|Plata quemada|1997|crimen,tensión,clase social
B|Respiración artificial|1980|humor negro,poco convencional,intimidad
B|La traición de Rita Hayworth|1968|intimidad,familia,poco convencional
B|Boquitas pintadas|1969|tradición,intimidad,humor negro
B|El beso de la mujer araña|1976|política,intimidad,medios
B|La casa de los espíritus|1982|familia,política,tradición
B|Eva Luna|1987|tradición,intimidad,poco convencional
B|Paula|1994|familia,melancolía,intimidad
B|Como agua para chocolate|1989|familia,tradición,intimidad
B|La sombra del viento|2001|misterio,arte,tradición
B|El juego del ángel|2008|misterio,arte,poco convencional
B|La catedral del mar|2006|tradición,tensión,familia
B|Los pilares de la tierra|1989|tradición,tensión,arte
B|El nombre de la rosa|1980|misterio,tradición,filosofía
B|El péndulo de Foucault|1988|poco convencional,filosofía,sátira
B|La isla del día de antes|1994|poco convencional,misterio,filosofía
B|Baudolino|2000|humor negro,tradición,poco convencional
B|Si una noche de invierno un viajero|1979|poco convencional,arte,identidad
B|Las ciudades invisibles|1972|asombro,arte,filosofía
B|El barón rampante|1957|fantasía,identidad,humor negro
B|Confesiones de una máscara|1949|identidad,intimidad,arte
B|Kafka en la orilla|2002|poco convencional,misterio,fantasía
B|Crónica del pájaro que da cuerda al mundo|1994|poco convencional,misterio,tensión
B|1Q84|2009|poco convencional,misterio,intimidad
B|Sputnik, mi amor|1999|intimidad,melancolía,poco convencional
B|La chica del cumpleaños|2002|intimidad,melancolía,poco convencional
B|La casa de los siete tejados|1851|tradición,misterio,familia
B|Moby-Dick|1851|obsesión,asombro,tradición
B|Las bostonianas|1886|intimidad,política,identidad
B|Otra vuelta de tuerca|1898|misterio,tensión,fantasía
B|El corazón de las tinieblas|1899|alienación,tensión,política
B|Lord Jim|1900|identidad,alienación,obsesión
B|El agente secreto|1907|política,tensión,misterio
B|Nostromo|1904|política,clase social,tradición
B|La línea de sombra|1917|identidad,tensión,melancolía
B|El gran Gatsby|1925|clase social,melancolía,identidad
B|Suave es la noche|1934|melancolía,intimidad,clase social
B|Hermosos y malditos|1922|clase social,intimidad,melancolía
B|El ruido y la furia|1929|familia,tensión,poco convencional
B|Mientras agonizo|1930|familia,tensión,tradición
B|Luz de agosto|1932|tensión,clase social,crimen
B|De ratones y hombres|1937|clase social,familia,melancolía
B|Cannery Row|1945|calma,clase social,humor negro
B|Adiós a las armas|1929|intimidad,tensión,política
B|Por quién doblan las campanas|1940|política,tensión,intimidad
B|El viejo y el mar|1952|calma,obsesión,asombro
B|París era una fiesta|1964|melancolía,arte,intimidad
B|Sin novedad en el frente|1929|tensión,política,conducta humana
B|La montaña mágica|1924|filosofía,intimidad,tradición
B|Los Buddenbrook|1901|familia,clase social,tradición
B|La metamorfosis|1915|alienación,familia,poco convencional
B|El proceso|1925|alienación,política,poco convencional
B|Carta al padre|1919|familia,intimidad,tensión
B|El hombre sin atributos|1930|poco convencional,filosofía,identidad
B|La guerra de los mundos|1898|asombro,tecnología,tensión
B|La máquina del tiempo|1895|tecnología,asombro,poco convencional
B|El hombre invisible|1897|tecnología,alienación,tensión
B|Un mundo feliz|1932|tecnología,sátira,conducta humana
B|Rebelión en la granja|1945|política,sátira,clase social
B|Homenaje a Cataluña|1938|política,tensión,investigación
B|Sin blanca en París y Londres|1933|clase social,melancolía,humor negro
B|Fahrenheit 451|1953|medios,tecnología,política
B|Crónicas marcianas|1950|asombro,melancolía,poco convencional
B|El hombre ilustrado|1951|asombro,fantasía,poco convencional
B|Ciberíada|1965|poco convencional,sátira,tecnología
B|Neuromante|1984|tecnología,alienación,crimen
B|Count Zero|1986|tecnología,crimen,misterio
B|Snow Crash|1992|tecnología,sátira,poco convencional
B|La chica mecánica|2009|tecnología,tensión,clase social
B|El problema de los tres cuerpos|2008|tecnología,asombro,política
B|El bosque oscuro|2008|tecnología,tensión,filosofía
B|El fin de la muerte|2010|asombro,filosofía,tensión
B|La mano izquierda de la oscuridad|1969|identidad,poco convencional,filosofía
B|Los desposeídos|1974|política,filosofía,poco convencional
B|El nombre del mundo es Bosque|1972|política,tradición,filosofía
B|La rueda dentada|1971|tecnología,poco convencional,sátira
B|La narración de Arthur Gordon Pym|1838|asombro,tensión,misterio
B|Las aventuras de Huckleberry Finn|1884|tradición,familia,clase social
B|Un yanqui en la corte del rey Arturo|1889|sátira,política,poco convencional
B|Los viajes de Gulliver|1726|sátira,política,poco convencional
B|Cándido|1759|sátira,filosofía,humor negro
B|La cartuja de Parma|1839|política,intimidad,tradición
B|Rojo y negro|1830|clase social,obsesión,identidad
B|Los miserables|1862|clase social,política,familia
B|Nuestra Señora de París|1831|tradición,tensión,familia
B|El conde de Montecristo|1844|crimen,obsesión,investigación
B|Los tres mosqueteros|1844|tensión,familia,humor negro
B|Crimen y castigo|1866|crimen,obsesión,filosofía
B|Los hermanos Karamázov|1880|familia,filosofía,crimen
B|El idiota|1869|identidad,filosofía,intimidad
B|Los demonios|1872|política,poco convencional,filosofía
B|Memorias del subsuelo|1864|alienación,filosofía,humor negro
B|Guerra y paz|1869|política,familia,tradición
B|Anna Karénina|1878|intimidad,familia,tradición
B|La muerte de Iván Ilich|1886|filosofía,melancolía,intimidad
B|Almas muertas|1842|sátira,poco convencional,clase social
B|Corazón de perro|1925|sátira,tecnología,política
B|El Don apacible|1940|tradición,política,familia
B|La ciudad y la ciudad|2009|crimen,misterio,poco convencional
B|La casa de hojas|2000|poco convencional,tensión,arte
B|Bendición|2013|tecnología,poco convencional,misterio
B|Cadáver exquisito|2017|tensión,poco convencional,clase social
B|Distancia de rescate|2014|tensión,misterio,familia
B|Las cosas que perdimos en el fuego|2016|tensión,poco convencional,clase social
B|Los peligros de fumar en la cama|2009|tensión,poco convencional,intimidad
B|Nuestra parte de noche|2019|misterio,familia,tensión
B|Kentukis|2018|tecnología,conducta humana,poco convencional
B|El núcleo del disturbio|2002|humor negro,poco convencional,clase social
B|Los siete locos|1929|política,poco convencional,alienación
B|Los lanzallamas|1931|política,alienación,tensión
B|Adán Buenosayres|1948|poco convencional,arte,tradición
B|El juguete rabioso|1926|clase social,alienación,identidad
B|Zama|1956|melancolía,tradición,política
B|El astillero|1961|alienación,trabajo,melancolía
B|Un mundo para Julius|1970|clase social,familia,tradición
B|La ciudad de las bestias|2002|asombro,política,identidad
B|La suma de los días|2007|familia,melancolía,intimidad
B|El cuaderno de Maya|2011|crimen,identidad,tensión
B|Inés del alma mía|2006|tradición,política,intimidad
B|El Zorro|2005|tradición,arte,identidad
B|Retrato en sepia|2000|familia,tradición,misterio
B|Hija de la fortuna|1999|tradición,clase social,asombro
B|Mi país inventado|2003|melancolía,tradición,política
B|El bosque de los pigmeos|2004|asombro,tensión,identidad
B|La isla bajo el mar|2009|clase social,tradición,tensión
B|El amante japonés|2015|intimidad,melancolía,política
B|Más allá del invierno|2017|intimidad,política,familia
B|Largo pétalo de mar|2019|política,familia,tradición
B|Violeta|2022|familia,política,intimidad
B|El viento conoce mi nombre|2023|familia,tensión,política
B|Hamnet|2020|familia,melancolía,arte
B|El año de la muerte de Ricardo Reis|1984|identidad,melancolía,filosofía
B|Ensayo sobre la ceguera|1995|clase social,conducta humana,tensión
B|Ensayo sobre la lucidez|2004|política,sátira,conducta humana
B|La balsa de piedra|1986|política,asombro,filosofía
B|Las intermitencias de la muerte|2005|poco convencional,filosofía,sátira
B|El hombre duplicado|2002|identidad,poco convencional,filosofía
B|Memorial del convento|1982|tradición,arte,familia
B|Historia del cerco de Lisboa|1989|arte,identidad,política
B|La dama del perrito|1899|intimidad,melancolía,tradición
B|La gaviota|1896|arte,familia,tensión
B|Las tres hermanas|1901|familia,melancolía,trabajo
B|El jardín de los cerezos|1904|tradición,clase social,melancolía
B|La señora Dalloway|1925|intimidad,identidad,melancolía
B|Al faro|1927|familia,arte,melancolía
B|Orlando|1928|identidad,poco convencional,arte
B|Las olas|1931|arte,poco convencional,identidad
B|Una habitación propia|1929|arte,política,identidad
B|Cumbres borrascosas|1847|intimidad,tensión,tradición
B|Jane Eyre|1847|identidad,tradición,intimidad
B|El extraño caso del doctor Jekyll y el señor Hyde|1886|identidad,poco convencional,tensión
B|Frankenstein|1818|tecnología,identidad,tensión
B|Drácula|1897|tensión,tradición,fantasía
B|El retrato de Dorian Gray|1890|identidad,arte,poco convencional
B|El fantasma de Canterville|1887|humor negro,fantasía,sátira
B|La importancia de llamarse Ernesto|1895|sátira,identidad,humor negro
B|Casa desolada|1853|clase social,misterio,tradición
B|Tiempos difíciles|1854|clase social,trabajo,sátira
B|Grandes esperanzas|1861|clase social,identidad,tradición
B|Historia de dos ciudades|1859|política,tensión,tradición
B|Nuestro común amigo|1865|clase social,intimidad,misterio
B|El señor de los anillos|1954|fantasía,tradición,asombro
B|El hobbit|1937|fantasía,asombro,familia
B|El Silmarillion|1977|tradición,fantasía,arte
B|La historia de Kullervo|2015|tensión,tradición,fantasía
B|Juego de tronos|1996|política,familia,tensión
B|Choque de reyes|1998|política,tensión,familia
B|Tormenta de espadas|2000|política,tensión,crimen
B|Festín de cuervos|2005|política,crimen,tensión
B|Danza de dragones|2011|política,tensión,tradición
B|El nombre del viento|2007|arte,misterio,fantasía
B|El temor de un hombre sabio|2011|arte,misterio,poco convencional
B|Palabras de luz|2014|fantasía,tensión,misterio
B|Juramentada|2017|tensión,tradición,asombro
B|El ritmo de la guerra|2020|tensión,familia,asombro
B|Fundación e Imperio|1952|política,tensión,tecnología
B|Segunda Fundación|1953|política,misterio,tecnología
B|Yo, robot|1950|tecnología,conducta humana,filosofía
B|El fin de la eternidad|1955|tecnología,poco convencional,filosofía
B|Los propios dioses|1972|tecnología,asombro,filosofía
B|La última pregunta|1956|asombro,filosofía,tensión
B|Soy leyenda|1954|alienación,tensión,poco convencional
B|El hombre menguante|1956|alienación,tensión,poco convencional
B|La casa infernal|1971|tensión,fantasía,misterio
B|El resplandor|1977|tensión,familia,misterio
B|It|1986|tensión,familia,tradición
B|Carrie|1974|tensión,identidad,conducta humana
B|La larga marcha|1979|tensión,política,conducta humana
B|El misterio de Salem's Lot|1975|tensión,tradición,misterio
B|La zona muerta|1979|política,tensión,poco convencional
B|22/11/63|2011|política,intimidad,tensión
B|Doctor Sueño|2013|tensión,misterio,familia
B|Holly|2023|crimen,tensión,conducta humana
B|El instituto|2019|tensión,tecnología,familia
B|Quien pierde paga|2015|crimen,tensión,obsesión
B|La sombra de la sirena|2011|crimen,investigación,misterio
B|Los cien años de Lenni y Margot|2020|intimidad,melancolía,calma
B|El abuelo que saltó por la ventana y se largó|2009|humor negro,poco convencional,calma
B|La analfabeta que era un genio de los números|2013|humor negro,política,clase social
B|El hombre que perseguía su sombra|2016|crimen,tensión,investigación
B|Eleanor Oliphant está perfectamente|2017|intimidad,melancolía,incomodidad
B|La campana de cristal|1963|melancolía,identidad,alienación
B|La mujer eunuco|1970|intimidad,política,identidad
B|Sobre la fotografía|1977|medios,arte,filosofía
B|Cómo mueren las democracias|2018|política,investigación,conducta humana
B|Pensar rápido, pensar despacio|2011|conducta humana,filosofía,trabajo
B|Antifrágil|2012|conducta humana,filosofía,trabajo
B|Sapiens|2011|tradición,investigación,conducta humana
B|21 lecciones para el siglo XXI|2018|tecnología,política,filosofía
B|El infinito en un junco|2019|arte,tradición,investigación
B|Fariña|2015|crimen,política,investigación
B|La vida secreta de las plantas|1973|asombro,investigación,filosofía
B|La utilidad de lo inútil|2013|arte,filosofía,calma
B|Elogio de la lentitud|2004|calma,filosofía,trabajo
B|El arte de la guerra|1905|política,tensión,filosofía
B|El libro de los cinco anillos|1645|tradición,filosofía,trabajo
B|Hagakure|1716|tradición,filosofía,tensión
B|El príncipe|1532|política,tensión,filosofía
B|Utopía|1516|política,poco convencional,filosofía
B|Elogio de la locura|1511|sátira,filosofía,tradición
B|El contrato social|1762|política,filosofía,tradición
B|El espíritu de las leyes|1748|política,filosofía,tradición
B|La riqueza de las naciones|1776|trabajo,política,filosofía
B|Crítica de la razón pura|1781|filosofía,investigación,arte
B|Fundamentación de la metafísica de las costumbres|1785|filosofía,conducta humana,tradición
B|Así habló Zaratustra|1883|filosofía,poco convencional,arte
B|La genealogía de la moral|1887|filosofía,conducta humana,tradición
B|Ser y tiempo|1927|filosofía,poco convencional,identidad
B|El ser y la nada|1943|filosofía,alienación,identidad
B|La náusea|1938|alienación,filosofía,poco convencional
B|Los caminos de la libertad|1945|política,filosofía,intimidad
B|El mito de Sísifo|1942|filosofía,melancolía,tensión
B|El hombre rebelde|1951|política,filosofía,tensión
B|La caída|1956|identidad,filosofía,humor negro
B|Vigilar y castigar|1975|política,filosofía,conducta humana
B|Historia de la sexualidad|1976|identidad,política,filosofía
B|Las palabras y las cosas|1966|poco convencional,filosofía,tradición
B|El orden del discurso|1970|medios,política,filosofía
B|La sociedad del espectáculo|1967|medios,política,sátira
B|El sistema de los objetos|1968|clase social,medios,filosofía
B|Amor líquido|2003|intimidad,filosofía,clase social
B|Vida de consumo|2007|clase social,medios,filosofía
B|El capital en el siglo XXI|2013|clase social,política,investigación
B|Por qué fracasan los países|2012|política,clase social,investigación
B|Armas, gérmenes y acero|1997|investigación,tradición,política
B|El gen egoísta|1976|investigación,conducta humana,filosofía
B|El relojero ciego|1986|investigación,filosofía,asombro
B|Breves respuestas a las grandes preguntas|2018|investigación,filosofía,asombro
B|El universo en una cáscara de nuez|2001|asombro,investigación,filosofía
B|Siete breves lecciones de física|2014|asombro,investigación,calma
B|Un punto azul pálido|1994|asombro,investigación,filosofía
B|El mundo y sus demonios|1995|investigación,filosofía,política
B|El hombre que confundió a su mujer con un sombrero|1985|conducta humana,misterio,arte
B|Musicofilia|2007|arte,conducta humana,asombro
B|Alucinaciones|2012|conducta humana,misterio,arte
B|Pensar con las manos|2009|trabajo,arte,filosofía
B|El instante eterno|2001|filosofía,arte,intimidad
B|Mientras escribo|2000|trabajo,arte,identidad
B|Los cuadernos de Malte Laurids Brigge|1910|alienación,arte,intimidad
B|Elegías de Duino|1923|arte,melancolía,filosofía
B|La educación sentimental|1869|intimidad,clase social,melancolía
B|Madame Bovary|1856|intimidad,clase social,sátira
B|Salambó|1862|tradición,tensión,arte
B|Bel Ami|1885|clase social,sátira,identidad
B|Germinal|1885|clase social,trabajo,política
B|Naná|1880|clase social,medios,sátira
B|La taberna|1877|clase social,melancolía,tensión
B|La bestia humana|1890|crimen,tensión,clase social
B|El vientre de París|1873|clase social,tradición,humor negro
B|En busca del tiempo perdido|1913|melancolía,arte,intimidad
B|Poeta en Nueva York|1940|arte,alienación,tensión
B|La casa de Bernarda Alba|1945|familia,tensión,tradición
B|Mariana Pineda|1927|política,tradición,arte
B|Veinte poemas de amor y una canción desesperada|1924|intimidad,arte,melancolía
B|España en el corazón|1937|política,tensión,arte
B|La Araucana|1569|tradición,política,arte
B|Os Lusíadas|1572|tradición,asombro,política
B|Kokoro|1914|alienación,identidad,melancolía
D|Grizzly Man|2005|conducta humana,obsesión,asombro
D|Hoop Dreams|1994|clase social,trabajo,asombro
D|The Fog of War|2003|política,investigación,conducta humana
D|Citizenfour|2014|política,tecnología,medios
D|Bowling for Columbine|2002|política,sátira,conducta humana
D|Fahrenheit 9/11|2004|política,sátira,medios
D|Sicko|2007|política,sátira,clase social
D|The Social Dilemma|2020|tecnología,medios,conducta humana
D|Jiro Dreams of Sushi|2011|trabajo,arte,obsesión
D|Searching for Sugar Man|2012|arte,misterio,melancolía
D|Exit Through the Gift Shop|2010|arte,medios,sátira
D|Capturing the Friedmans|2003|familia,crimen,conducta humana
D|Making a Murderer|2015|crimen,investigación,política
D|Wild Wild Country|2018|política,conducta humana,medios
D|Tiger King|2020|conducta humana,medios,poco convencional
D|Don't F**k with Cats|2019|crimen,investigación,medios
D|Three Identical Strangers|2018|identidad,misterio,conducta humana
D|Touching the Void|2003|tensión,obsesión,asombro
D|The Dawn Wall|2017|obsesión,trabajo,asombro
D|Cartel Land|2015|crimen,política,tensión
D|City of Ghosts|2017|política,medios,tensión
D|Last Men in Aleppo|2017|tensión,política,conducta humana
D|For Sama|2019|familia,política,tensión
D|Crip Camp|2020|política,identidad,familia
D|I Am Not Your Negro|2016|política,medios,identidad
D|O.J.: Made in America|2016|crimen,medios,clase social
D|Sans Soleil|1983|medios,arte,poco convencional
D|Koyaanisqatsi|1982|asombro,tecnología,arte
D|Grey Gardens|1975|familia,conducta humana,melancolía
D|Paris Is Burning|1990|identidad,clase social,arte
D|The Look of Silence|2014|política,conducta humana,investigación
D|Cameraperson|2016|medios,arte,conducta humana
D|Fire of Love|2022|asombro,obsesión,intimidad
D|20 Days in Mariupol|2023|tensión,política,medios
D|American Factory|2019|trabajo,clase social,política
D|Honeyland|2019|tradición,trabajo,calma
D|Stories We Tell|2012|familia,misterio,medios
D|When We Were Kings|1996|arte,identidad,medios
D|The King of Kong|2007|obsesión,humor negro,conducta humana
D|Anvil! The Story of Anvil|2008|arte,humor negro,melancolía
D|Dig!|2004|arte,obsesión,medios
D|Metallica: Some Kind of Monster|2004|arte,tensión,conducta humana
D|Buena Vista Social Club|1999|tradición,arte,melancolía
D|Ryuichi Sakamoto: Coda|2017|arte,calma,melancolía
D|Kurt Cobain: Montage of Heck|2015|arte,melancolía,medios
D|What Happened, Miss Simone?|2015|arte,política,identidad
D|The Beatles: Get Back|2021|arte,trabajo,calma
D|Summer of Soul|2021|arte,política,asombro
D|20 Feet from Stardom|2013|arte,trabajo,identidad
D|Stop Making Sense|1984|arte,tensión,asombro
D|The Last Waltz|1978|arte,tradición,melancolía
D|Woodstock|1970|arte,asombro,tradición
D|Dont Look Back|1967|medios,arte,identidad
D|Monterey Pop|1968|arte,asombro,tradición
D|Man with a Movie Camera|1929|arte,poco convencional,asombro
D|Nanook of the North|1922|tradición,asombro,medios
D|Los Angeles Plays Itself|2003|medios,arte,investigación
D|The Emperor's Naked Army Marches On|1987|política,conducta humana,poco convencional
D|The War Game|1966|política,tensión,medios
D|F for Fake|1973|medios,arte,poco convencional
D|Gates of Heaven|1978|conducta humana,calma,poco convencional
P|:This American Life|1995|investigación,conducta humana,medios|This American Life
P|:Planet Money|2008|trabajo,clase social,investigación|NPR
P|:the memory palace|2008|tradición,melancolía,investigación|Nate DiMeo
P|My Favorite Murder|2016|crimen,humor negro,conducta humana
P|:Stuff You Should Know|2008|investigación,conducta humana,calma|iHeartPodcasts
P|:Invisibilia|2015|conducta humana,investigación,poco convencional|NPR
P|:The History of Rome|2007|tradición,política,investigación|Mike Duncan
P|Hardcore History|2006|tensión,tradición,investigación
P|:The Rest Is Politics|2022|política,medios,sátira|Goalhanger
P|:Pod Save America|2017|política,sátira,medios|Pod Save America
P|WTF with Marc Maron|2009|humor negro,intimidad,medios
P|:Conan O’Brien Needs A Friend|2018|humor negro,intimidad,incomodidad|Team Coco & Earwolf
P|:SmartLess|2020|humor negro,medios,incomodidad|Jason Bateman, Sean Hayes, Will Arnett
P|Scriptnotes|2011|arte,trabajo,investigación
P|:Song Exploder|2014|arte,trabajo,intimidad|Hrishikesh Hirway
P|:Switched on Pop|2014|arte,medios,investigación|Vulture
P|:Cocaine & Rhinestones: The History of Country Music|2017|arte,tradición,crimen|Tyler Mahan Coe
P|:The Teacher's Pet|2018|crimen,investigación,medios|The Australian
M|ATRAVESAO|2026|arte,intimidad
M|Al Estilo 602|2026|arte,intimidad
M|Ballet Class 2026|2026|intimidad,arte
M|Beethoven Folk #1: String Quartets, Op. 18|2026|arte,intimidad
M|Bravos|2026|intimidad,arte
M|Christmas Jazz 2026|2026|calma,arte
M|Festina Lente|2026|intimidad,arte
M|Frozen - EP|2026|intimidad,arte
M|In Illo Tempore (La tradición no es la adoración de las cenizas, sino la preservación del fuego" Gustav Mahler)|2026|tradición,arte
M|Jin Tae Album L Eternel - EP|2026|intimidad,arte
M|LA MAKETA|2026|intimidad,arte
M|Lost Weekend|2026|arte,intimidad
M|Navidad Flamenca A Lo Peláe, Vol.III - EP|2026|arte,intimidad
M|Noche de Pánico|2026|arte,tensión
M|Pisteando Con La Regida, Vol. 4|2026|arte,intimidad
M|REVIVE+|2026|intimidad,arte
M|Ride Lonesome|2026|arte,intimidad
M|SEXTO SENTIDO - EP|2026|intimidad,arte
M|Sinfønico|2026|intimidad,arte
M|Sono Lucio|2026|arte,intimidad
M|Tchaikovsky: The Nutcracker (Remastered 2026)|2026|arte,intimidad
M|That's Just Me|2026|tradición,intimidad
M|The Night Watch (Live at the Rijksmuseum)|2026|arte,tensión
M|felice sì, ma tutto sbagliato|2026|intimidad,arte
M|Don't Mind If I Do (Deluxe)|2025|tradición,intimidad
M|Double Infinity|2025|arte,intimidad
M|Latidos|2025|arte,tradición
M|Memories and Empties|2025|tradición,intimidad
M|Regálame Esta Noche, Homenaje a Roberto Cantoral|2025|arte,intimidad
M|SECO|2025|arte,tradición
M|Todo Es Posible En Navidad (Edición Especial)|2025|intimidad,arte
M|Yours - EP|2025|calma,arte,intimidad
M|Christmas (Deluxe 10th Anniversary Edition)|2024|arte,intimidad
M|Christmas (Deluxe Edition)|2024|arte,intimidad
M|Ejército de salvación|2024|arte,tensión
M|Feliz Navidad|2024|tradición,arte
M|Hoy No Me Puedo Levantar (Obra Musical HNMPL)|2024|intimidad,arte
M|KINTSUGI|2024|arte,tradición
M|Messiaen: Turangalîla-Symphonie|2024|arte,intimidad
F|Avengers: Doomsday|2026|tecnología,asombro,fantasía,tensión
F|You Can See Everything|2026|intimidad,identidad
F|The Hunger Games: Sunrise on the Reaping|2026|tensión,crimen,tecnología,asombro
F|Jailer 2|2026|intimidad,identidad
F|Dune: Part Three|2026|tensión,crimen,intimidad,melancolía
F|Scene|2026|intimidad,identidad
F|Clayface|2026|tensión,misterio,crimen,tecnología
F|The Odyssey|2026|fantasía,asombro,tensión
F|Wildwood|2026|fantasía,asombro,familia,tensión
F|Godzilla Minus Zero|2026|intimidad,identidad
F|Ramayana|2026|intimidad,identidad
F|Eetha|2026|intimidad,identidad
F|Spider-Man: Brand New Day|2026|tecnología,asombro,familia,tensión
F|Maatrubhumi: May War Rest in Peace|2026|intimidad,identidad
F|Ebenezer|2026|intimidad,identidad
F|Obsession|2025|intimidad,identidad
F|Wicker|2026|humor negro,sátira,intimidad,melancolía
F|O.M: Operation Mole|2026|intimidad,identidad
F|Wild Horse Nine|2026|intimidad,identidad
F|Primetime|2026|intimidad,identidad
F|I Play Rocky|2026|intimidad,identidad
F|The Further Mis-Adventures of Cliff Booth|2026|intimidad,identidad
F|Resident Evil|2026|intimidad,identidad
F|Street Fighter|2026|fantasía,familia,tensión,asombro
F|King|2026|intimidad,identidad
F|La bola negra|2026|intimidad,identidad
F|Drishyam: The Conclusion|2026|intimidad,identidad
F|The Mosquito Bowl|2026|intimidad,identidad
F|Hexed|2026|intimidad,identidad
F|Backrooms|2026|tensión,misterio,tecnología,asombro
F|Verity|2026|tensión,crimen,intimidad,melancolía
F|The End of Oak Street|2026|tecnología,asombro,tensión,política
F|Baththa|2026|intimidad,identidad
F|Heart of the Beast|2026|tensión,crimen,asombro
F|Dorothy|2026|intimidad,identidad
F|The Invite|2026|humor negro,sátira,arte,identidad
F|Werwulf|2026|intimidad,identidad
F|Steps|2026|intimidad,identidad
F|Hanuman Ansh|2026|intimidad,identidad
F|Yeh Prem Mol Liya|2026|intimidad,identidad
F|Ray Gunn|2026|crimen,misterio,tecnología,asombro
F|Aakasamlo Oka Tara|2026|tecnología,asombro
F|Project Hail Mary|2026|tecnología,asombro,tensión,medios
F|Avengers Endgame: Encore|2026|intimidad,identidad
F|Ranabaali|2026|intimidad,identidad
F|Other Mommy|2026|intimidad,identidad
F|Digger|2026|humor negro,sátira,tecnología,asombro
F|Buddy|2026|intimidad,identidad
F|Behemoth!|2026|intimidad,identidad
F|Mookuthi Amman 2|2026|intimidad,identidad
F|Guarding Stars|2026|intimidad,identidad
F|The Cat in the Hat|2026|humor negro,sátira,fantasía,asombro
F|Disclosure Day|2026|tecnología,asombro,política,tensión
F|Mr. Irrelevant|2026|tradición,identidad,tensión,trabajo
F|The Man with the Bag|2026|humor negro,sátira,tensión,asombro
F|The Dog Stars|2026|tecnología,asombro,tensión
F|Club Kid|2026|intimidad,identidad
F|Whalefall|2026|tensión,crimen
F|Dhurandhar: The Revenge|2026|intimidad,identidad
F|Elsinore|2026|intimidad,identidad
F|Udta Teer|2026|intimidad,identidad
F|Madden|2026|tradición,identidad,tensión,trabajo
F|Weapons|2025|tensión,misterio,fantasía,asombro
F|Gunmaaster G9|2026|intimidad,identidad
F|Toxic|2026|tensión,crimen,misterio,asombro
F|Jumanji: Open World|2026|humor negro,sátira,fantasía,asombro
F|Heartland|2026|intimidad,identidad
F|Paper Tiger|2026|crimen,misterio
F|Love of Your Life|2026|intimidad,identidad
F|Artificial|2026|intimidad,identidad
F|How to Rob a Bank|2026|intimidad,identidad
F|Sense and Sensibility|2026|intimidad,identidad
F|The Drama|2026|humor negro,sátira,intimidad,melancolía
F|Klara and the Sun|2026|tecnología,asombro,tensión,política
F|Hope|2026|tensión,crimen,tecnología,asombro
F|In a Holidaze|2026|intimidad,identidad
F|Breeder|2026|intimidad,identidad
F|Mirzapur|2026|intimidad,identidad
F|Ali G: Who Iz I?|2026|intimidad,identidad
F|Josephine|2026|tensión,crimen,tradición,identidad
F|Coyote vs. Acme|2026|humor negro,sátira,fantasía,familia
F|Dhurandhar|2025|intimidad,identidad
F|Forgotten Island|2026|intimidad,identidad
F|Daayra|2026|intimidad,identidad
F|Violent Night 2|2026|crimen,misterio,humor negro,sátira
F|Focker In-Law|2026|humor negro,sátira
F|Animals|2026|tensión,crimen,misterio,arte
F|Michael|2026|tradición,identidad,arte,medios
F|Fjord|2026|intimidad,identidad
F|The Social Reckoning|2026|tensión,crimen,tradición,identidad
F|Possible Love|2026|intimidad,identidad
F|The Paradise|2026|intimidad,identidad
F|Ghost Soldier|2026|intimidad,identidad
F|One Battle After Another|2025|tensión,misterio,crimen,humor negro
F|Tony|2026|intimidad,identidad
F|Premada Oorali|2026|intimidad,identidad
F|The Vvaan: Force of the Forrest|2026|intimidad,identidad
F|Vishwanath & Sons|2026|intimidad,identidad
F|The Cycle|2026|intimidad,identidad
F|I'm Game|2026|intimidad,identidad
F|John Doe|2026|intimidad,identidad
F|The Uprising|2026|tensión,asombro
F|Practical Magic 2|2026|humor negro,sátira,intimidad,melancolía
F|The Debut|2026|humor negro,sátira,arte
F|A Dog's Perfect Christmas|2026|intimidad,identidad
F|Bouma|2026|intimidad,identidad
F|Pressure|2026|política,tensión
F|Nayyi Navelli|2026|intimidad,identidad
F|Bad Apples|2025|intimidad,identidad
F|Vrushakarma|2026|intimidad,identidad
F|By Any Means|2026|tensión,crimen,misterio,tradición
F|KPop Demon Hunters|2025|fantasía,asombro,familia,tensión
F|Bethlehem Kudumba Unit|2026|intimidad,identidad
F|Way of the Warrior Kid|2026|familia,medios
F|Toy Story 5|2026|humor negro,sátira,fantasía,familia
F|Give Me Some Sugah|2026|intimidad,identidad
F|Bad Day|2026|intimidad,identidad
F|The Death of Robin Hood|2026|tensión,crimen
F|Hokum|2026|tensión,misterio,medios,tradición
F|The Angry Birds Movie 3|2026|humor negro,sátira,fantasía,familia
F|Insidious: Out of the Further|2026|tensión,misterio,crimen
F|Prahaar: The Untold Story of Ujjwal Nikam|2026|intimidad,identidad
F|Drummer Boy|2026|intimidad,identidad
F|Supergirl|2026|tecnología,asombro,tensión,política
F|Marty Supreme|2025|intimidad,identidad
F|Jimmy|2026|intimidad,identidad
F|The Sheep Detectives|2026|tensión,crimen,misterio,humor negro
F|Masters of the Universe|2026|humor negro,sátira,intimidad,melancolía
F|Clashing Through the Snow|2026|intimidad,identidad
F|Your Mother Your Mother Your Mother|2026|intimidad,identidad
F|Karuppu|2026|fantasía,asombro,tensión,política
F|Confession|2026|intimidad,identidad
F|Teenage Sex and Death at Camp Miasma|2026|intimidad,identidad
F|NAZA|2026|intimidad,identidad
F|Avatar: Fire and Ash|2025|intimidad,melancolía,tecnología,asombro
F|Immortal|2026|intimidad,identidad
F|418|2026|intimidad,identidad
F|Evil Dead Burn|2026|tensión,misterio,política,medios
F|The Only Living Pickpocket in New York|2026|intimidad,identidad
F|Fatherland|2026|intimidad,identidad
F|Tenzing|2026|tradición,identidad
F|Scream 7|2026|tensión,misterio,crimen,política
F|Remain|2026|tensión,crimen,intimidad,melancolía
F|28 Years Later: The Bone Temple|2026|tensión,misterio,tecnología,asombro
F|Batman: Knightfall|2026|intimidad,identidad
F|The Super Mario Galaxy Movie|2026|humor negro,sátira,tecnología,asombro
F|Train|2026|tensión,crimen,asombro
F|Vibe|2026|intimidad,identidad
F|Proxies|2026|intimidad,identidad
F|Moana|2026|fantasía,asombro,familia,tensión
S|Nation's Dumbest|2026|intimidad,identidad
S|Billy Joel: And So It Goes|2025|arte,intimidad,identidad
S|The Celebrity Traitors|2025|intimidad,identidad
S|Solar System|2024|intimidad,identidad
S|Witch Hat Atelier|2026|fantasía,asombro,familia,tensión
S|Me and Thee|2025|crimen,misterio,humor negro,sátira
S|Reset|2025|intimidad,melancolía
S|Dirty Business|2026|intimidad,identidad
S|The Pitt|2025|intimidad,identidad
S|Радар|2026|tensión,crimen,fantasía,asombro
S|Dexter: Resurrection|2025|crimen,misterio
S|Leap Day|2025|tensión,crimen
S|Century of Love|2024|intimidad,melancolía,tensión,asombro
S|Asia|2024|asombro,intimidad,identidad
S|My Magic Prophecy|2025|crimen,misterio,intimidad,melancolía
S|Red Bull Soapbox Race|2025|tensión,trabajo
S|Castle Impossible|2025|intimidad,identidad
S|Star Wars: Maul - Shadow Lord|2026|intimidad,identidad
S|Prime News|2024|intimidad,identidad
S|LOL: Last One Laughing UK|2025|humor negro,sátira
S|Boys in Love|2025|humor negro,sátira,intimidad,melancolía
S|Lover Merman|2025|intimidad,melancolía,fantasía,asombro
S|Big Brother|2025|intimidad,identidad
S|The Heart Killers|2024|humor negro,sátira,intimidad,melancolía
S|Big Cats 24/7|2024|asombro,intimidad,identidad
S|Revenged Love|2025|intimidad,melancolía
S|Heated Rivalry|2025|intimidad,melancolía,tensión,trabajo
S|Khemjira|2025|tensión,misterio,intimidad,melancolía
S|World War II with Tom Hanks|2026|política,tensión,tradición,identidad
S|MobLand|2025|crimen,misterio
S|Glass Heart|2025|arte,intimidad,identidad
S|Blue Box|2024|humor negro,sátira,fantasía,familia
S|Celtics City|2025|tensión,trabajo
S|Ticket to Heaven|2026|intimidad,melancolía
S|Empathie|2025|intimidad,identidad
S|Teach You a Lesson|2026|tensión,asombro
S|Long Way Home|2025|tensión,asombro
S|Tucci in Italy|2025|asombro,arte
S|Underdogs|2025|humor negro,sátira,asombro
S|Small Prophets|2026|humor negro,sátira,fantasía,asombro
S|Smoking Behind the Supermarket with You|2026|humor negro,sátira,intimidad,melancolía
S|Friendly Rivalry|2025|tensión,crimen,misterio
S|Hazardous History with Henry Winkler|2025|tensión,crimen,humor negro,sátira
S|Bon Appétit, Your Majesty|2025|tradición,identidad,arte
S|The UnXplained: Mysteries of the Universe|2024|intimidad,identidad
S|Jo Nesbøs Harry Hole|2026|tensión,crimen
S|Wyatt Earp and the Cowboy War|2024|tradición,identidad
S|The Judge from Hell|2024|crimen,misterio,fantasía,asombro
S|James May's Great Explorers|2025|asombro,intimidad,identidad
S|Mr. Plankton|2024|intimidad,melancolía
S|Clevatess|2025|fantasía,asombro,familia,tensión
S|Our Unwritten Seoul|2025|intimidad,melancolía
S|Scrubs|2026|humor negro,sátira
S|Had I Not Seen the Sun|2025|intimidad,identidad
S|Pluribus|2025|tensión,crimen
S|Heweliusz|2025|tradición,identidad
S|Vitrerie Joyal|2026|humor negro,sátira
S|Patience|2025|crimen,misterio
S|Destination X|2025|intimidad,identidad
S|How Disney Built America|2024|tradición,identidad
S|Perfect 10 Liners|2024|humor negro,sátira,intimidad,melancolía
S|The Ex-Morning|2025|humor negro,sátira,intimidad,melancolía
S|Leonardo da Vinci|2024|tradición,identidad
S|Walking with Dinosaurs|2025|tradición,identidad,asombro
S|What Comes After Love|2024|intimidad,melancolía
S|Adolescence|2025|crimen,misterio
S|The Traitors Ireland|2025|intimidad,identidad
S|Hunyadi|2025|intimidad,identidad
S|Million Dollar Secret|2025|tensión,asombro
S|Dutton Ranch|2026|tradición,tensión
S|Daemons of the Shadow Realm|2026|fantasía,asombro,familia,tensión
S|The Dinosaurs|2026|asombro,intimidad,identidad
S|NCIS: New York|2026|crimen,misterio,tensión,asombro
S|Ann Droid|2026|humor negro,sátira
S|The Icons That Built America|2024|intimidad,identidad
S|Last Samurai Standing|2025|tensión,asombro,tradición,identidad
S|Ar y Ffin|2024|crimen,misterio
S|Police 24/7|2024|intimidad,identidad
S|Pop Culture Jeopardy!|2024|arte,intimidad,identidad
S|The Ossan Newbie Adventurer, Trained to Death by the Most Powerful Party, Became Invincible|2024|fantasía,asombro,familia,tensión
S|When the Phone Rings|2024|intimidad,melancolía,misterio
S|The Boyfriend|2024|intimidad,melancolía
S|Little Disasters|2025|tensión,crimen
S|In the Eye of the Storm|2024|tensión,asombro,tradición,identidad
S|No Gain No Love|2024|humor negro,sátira,intimidad,melancolía
S|Dating Naked UK|2024|intimidad,melancolía
S|Widow's Bay|2026|tensión,misterio,humor negro,sátira
S|Fourever You|2024|intimidad,melancolía
S|Northwoods Survival|2024|tensión,asombro
S|Harry Potter: Wizards of Baking|2024|arte,intimidad,identidad
S|Churchill at War|2024|política,tensión,tradición,identidad
S|Memoir of Rati|2025|intimidad,melancolía,tradición,identidad
S|The Takedown: American Aryans|2025|intimidad,identidad
S|American Manhunt: Osama bin Laden|2025|intimidad,identidad
S|History's Deadliest with Ving Rhames|2026|tradición,identidad
S|Mystery Island|2023|misterio,intimidad,identidad
S|Knife Edge: Chasing Michelin Stars|2025|arte,intimidad,identidad
S|Dead Ahead|2025|humor negro,sátira
S|Beyond the Bar|2025|política,conducta humana
S|Veronika|2024|tensión,crimen
S|Shifting Gears|2025|humor negro,sátira
S|Nine Bodies in a Mexican Morgue|2025|tensión,crimen,misterio
S|Geek Girl|2024|humor negro,sátira,intimidad,melancolía
S|4 Minutes|2024|intimidad,melancolía
S|Secret Service|2026|tensión,política
S|Prison Chronicles|2024|crimen,misterio,tradición,identidad
S|Worst Ex Ever|2024|crimen,misterio
S|The Real Murders on Elm Street|2024|crimen,misterio
S|Secret Level|2024|tensión,asombro
S|Can You Keep a Secret?|2026|humor negro,sátira
M|ATRAVESAO|2026|arte,intimidad|Rey Quinto
M|Al Estilo 602|2026|arte,intimidad|Edgardo Nuñez
M|Ballet Class 2026|2026|intimidad,arte|Andrew Holdsworth
M|Beethoven Folk #1: String Quartets, Op. 18|2026|arte,intimidad|Quatuor Zaïde
M|Bravos|2026|intimidad,arte|Niños
M|Christmas Jazz 2026|2026|calma,arte|Cafe Music BGM Channel
M|Festina Lente|2026|intimidad,arte|Eñaut Elorrieta
M|Frozen - EP|2026|intimidad,arte|Madonna & Sickick
M|In Illo Tempore (La tradición no es la adoración de las cenizas, sino la preservación del fuego" Gustav Mahler)|2026|tradición,arte|Mayte Martín
M|Jin Tae Album L Eternel - EP|2026|intimidad,arte|Jin tae
M|LA MAKETA|2026|intimidad,arte|Estopa
M|Lost Weekend|2026|arte,intimidad|Phoebe Bridgers
M|Navidad Flamenca A Lo Peláe, Vol.III - EP|2026|arte,intimidad|María Peláe & Raya Real
M|Noche de Pánico|2026|arte,tensión|Nuevos Vicios
M|Pisteando Con La Regida, Vol. 4|2026|arte,intimidad|Fuerza Regida
M|REVIVE+|2026|intimidad,arte|IVE
M|Ride Lonesome|2026|arte,intimidad|Beck
M|SEXTO SENTIDO - EP|2026|intimidad,arte|Ela Taubert
M|Sinfønico|2026|intimidad,arte|Pablo Alborán
M|Sono Lucio|2026|arte,intimidad|Lucio Dalla
M|Tchaikovsky: The Nutcracker (Remastered 2026)|2026|arte,intimidad|Berliner Philharmoniker & Mstislav Rostropovich
M|That's Just Me|2026|tradición,intimidad|Riley Green
M|The Night Watch (Live at the Rijksmuseum)|2026|arte,tensión|Sting
M|felice sì, ma tutto sbagliato|2026|intimidad,arte|Marco Mengoni
M|Don't Mind If I Do (Deluxe)|2025|tradición,intimidad|Riley Green
M|Double Infinity|2025|arte,intimidad|Big Thief
M|Latidos|2025|arte,tradición|Raul Camacho
M|Memories and Empties|2025|tradición,intimidad|Colter Wall
M|Regálame Esta Noche, Homenaje a Roberto Cantoral|2025|arte,intimidad|Orquesta Sinfónica de Minería & Enrique Patron De Rueda
M|SECO|2025|arte,tradición|Ricardo Arjona
M|Todo Es Posible En Navidad (Edición Especial)|2025|intimidad,arte|David Bisbal
M|Yours - EP|2025|calma,arte,intimidad|SLOWBURN
M|Christmas (Deluxe 10th Anniversary Edition)|2024|arte,intimidad|Michael Bublé
M|Christmas (Deluxe Edition)|2024|arte,intimidad|HAUSER
M|Ejército de salvación|2024|arte,tensión|Love of Lesbian
M|Feliz Navidad|2024|tradición,arte|Niña Pastori
M|Hoy No Me Puedo Levantar (Obra Musical HNMPL)|2024|intimidad,arte|Fino Señores
M|KINTSUGI|2024|arte,tradición|Un Corazón
M|Messiaen: Turangalîla-Symphonie|2024|arte,intimidad|Yuja Wang, Cécile Lartigau, Boston Symphony Orchestra & Andris Nelsons
M|EL BAIFO|2026|arte,tradición|Quevedo
M|PBR ELBAIFO - Single|2026|arte,tradición|mvrk & Quevedo
M|SOY MEJOR 2.0 - Single|2026|arte,tradición|Kristina, Quevedo & Came Beats
M|NI BORRACHO - Single|2026|intimidad,arte|Quevedo
M|Not Giving Up On Us - Single|2026|tecnología,arte|Martin Garrix & Aitana
M|Dios los Bendiga (feat. Tito El Bambino) - Single|2026|arte,tradición|SAIKO
M|Pa Mi - Single|2026|clase social,política|Morad
M|NO ME GUILLO v2 - Single|2026|arte,tradición|Anmi, La Pantera & Kabasaki
M|pa ti toa <3 - Single|2026|intimidad,arte|Ana Mena & Lola Indigo
M|fill de la mar (2026)|2026|intimidad,arte|Rels B
M|EL BACHATÓN DE LA L - Single|2026|intimidad,arte|Lola Indigo & Lucho RK
M|HIJOS DE LA RUINA VOL. 4|2026|clase social,política|Natos y Waor, Recycled J & Hijos de la Ruina
M|MI VIDA - Single|2026|clase social,política|Natos y Waor, Recycled J, Morad & Hijos de la Ruina
M|barquito (bonus track) - Single|2026|arte,tradición|rusowsky
M|La Falda - Single|2026|arte,tradición|Judeline
M|BESITO - Single|2026|intimidad,arte|Judeline
M|Oral_Abisal|2026|arte,intimidad|Sílvia Pérez Cruz
M|Supersubmarina - Single|2026|arte,tensión|Vetusta Morla
M|Mi colección de duelos - Single|2026|arte,intimidad|Vetusta Morla
M|Si vuelves - Single|2026|arte,intimidad|Vetusta Morla
M|Papá - Single|2026|intimidad,arte|Dani Martín
M|Pueblo Salvaje I|2026|intimidad,arte|Manuel Carrasco
M|Pop Rock|2026|intimidad,arte|Melendi
M|Fecha de Caducidad - Single|2026|intimidad,arte|Melendi
M|MALASNOTICIAS. - Single|2026|arte,tradición|Álvaro Díaz & LATIN MAFIA
M|Hecho En Tiempos De Paz (Edición Especial)|2026|intimidad,arte|Viva Suecia
M|Fuimos Felices Aquí - Single|2026|arte,tensión|Viva Suecia & Repion
M|Manufacturas del Club de la Gente Sola (MCGS)|2026|arte,tensión|Arde Bogotá
M|Bigger Splash - Single|2026|arte,tensión|Arde Bogotá
M|Instrucciones - Single|2026|arte,tensión|Arde Bogotá
M|LET ME BE - Single|2026|tecnología,arte|The Second Voice
M|TUCHAT - Single|2025|arte,tradición|Quevedo
M|VIVIR PA' QUEDARSE|2025|arte,tradición|JC Reyes
M|NACER DE NUEVO|2025|clase social,política|JC Reyes
M|TATAMI - Single|2025|arte,tradición|JC Reyes
M|DONDE TE ESCONDES? 2.0 - Single|2025|tradición,asombro|Yapi & JC Reyes
M|LOQUITA - Single|2025|intimidad,arte|JC Reyes & Slayter
M|NINFO - Single|2025|arte,tradición|JC Reyes, De La Rose & MC Menor JP
M|Dónde están - Single|2025|clase social,política|Morad
M|Hoyo - Single|2025|clase social,política|Morad
M|Olvidar - Single|2025|clase social,política|Morad
M|TA FÁCIL|2025|arte,tradición|Lucho RK & La Pantera
M|PINKY PROMISE 2 - Single|2025|arte,tradición|La Pantera, Lucho RK & Pana YMB
M|Best Friend - Single|2025|clase social,política|Wos LasPalmas, La Pantera, Yanez & JuniorGC
M|Party Privado (feat. Raul Clyde) - Single|2025|arte,tradición|Soge Culebra, Juseph, La Pantera & Lucho RK
M|QUÉ HAGO - Single|2025|arte,tradición|La Pantera
M|Lárgate - Single|2025|intimidad,arte|Ana Mena
M|Flores - Single|2025|clase social,política|Delaossa
M|Still Luvin - Single|2025|intimidad,arte|Delaossa, Quevedo & Bigla The kid
M|afroLOVA 25'|2025|tradición,asombro|Rels B
M|Corazón Puro - Single|2025|intimidad,arte,tradición,asombro|Rvfv, Rels B & Morad
M|LA REINA (REMIX) - Single|2025|intimidad,arte|Lola Indigo, Maria Becerra & Villano Antillano
M|Angelito - Single|2025|arte,tradición|Bad Gyal & Trueno
M|Da Me - Single|2025|arte,tradición|Bad Gyal
M|Orilla - Single|2025|tecnología,arte|8belial, Bad Gyal & Virtual Flavor
M|LA LEYENDA - Single|2025|clase social,política|Recycled J
M|BAJO ZERO - Single|2025|clase social,política|Natos y Waor, Recycled J & Hijos de la Ruina
M|TE AVISÉ - Single|2025|clase social,política|FERNANDOCOSTA
M|DOLOR DE BARRIO|2025|clase social,política|FERNANDOCOSTA
M|AMOR DE BARRIO|2025|clase social,política|FERNANDOCOSTA
M|GRECOFERNANDA - Single|2025|clase social,política|FERNANDOCOSTA & GRECAS
M|Live from NPR's Tiny Desk - Single|2025|arte,tradición|rusowsky
M|BBY ROMEO - Single|2025|arte,tradición|rusowsky & Ralphie Choo
M|ALTAGAMA - Single|2025|arte,intimidad|rusowsky
M|VERANO SAUDADE - EP|2025|arte,tensión|Judeline
M|chica de cristal - Single|2025|intimidad,arte|Judeline
M|com você - Single|2025|intimidad,arte|Judeline & Amaia
M|TÚ ET MOI - Single|2025|intimidad,arte|Judeline & Mc Morena
M|Sílvia & Salvador|2025|arte,intimidad|Salvador Sobral & Sílvia Pérez Cruz
M|debe ser - Single|2025|intimidad,arte|Valeria Castro & Sílvia Pérez Cruz
M|Gigante|2025|intimidad,arte|Leiva
M|Hasta que me quede sin voz - Single|2025|intimidad,arte|Leiva
M|El Polvo de los Días Raros - Single|2025|intimidad,arte|Leiva
M|Caída Libre (feat. Robe) - Single|2025|arte,tensión|Leiva
M|10 Noches en Madrid - 25 p*t*s años (En Directo)|2025|arte,tensión|Dani Martín
M|Pueblo Salvaje II|2025|intimidad,arte|Manuel Carrasco
M|PO2054AZ|2025|intimidad,arte|Sen Senra
M|PO2054AZ (Vol.III)|2025|intimidad,arte|Sen Senra
M|Padiante - Single|2025|intimidad,arte|Sen Senra
M|KM0|2025|intimidad,arte|Pablo Alborán
M|Todo me va bien - Single|2025|arte,intimidad|Albert Pla & Kase.O
M|Hecho En Tiempos De Paz|2025|arte,tensión,intimidad|Viva Suecia
M|Dolor y Gloria - Single|2025|arte,tensión|Viva Suecia
M|Sangre - Single|2025|intimidad,arte|Viva Suecia & Siloé
M|LA ÚLTIMA - Single|2024|clase social,política|Quevedo
M|Akureyri - Single|2024|intimidad,arte|Aitana & Sebastián Yatra
M|YO LO SOÑÉ - Single|2024|clase social,política|SAIKO & Omar Montes
M|UNA BACHATA - Single|2024|intimidad,arte|Lola Indigo & SAIKO
M|FARDOS - Single|2024|clase social,política,arte,tradición|JC Reyes & De La Ghetto
M|Goteras - Single|2024|arte,tradición|Omar Montes & JC Reyes
M|Contento - Single|2024|clase social,política|Morad
M|París Como Hakimi - Single|2024|clase social,política|Morad
M|Lucy - Single|2024|clase social,política|Lucho RK, La Pantera & BDP Music
M|El Conjuntito - Single|2024|clase social,política|El Bobe & Omar Montes
M|LA SEVILLANA (SEVILLANAS) - Single|2024|tradición,arte|Omar Montes
M|CARITA TRISTE - Single|2024|intimidad,arte|Ana Mena & Emilia
M|Te Regalo - Single|2024|intimidad,arte|Rels B & J Abecia
M|La Vida Sin Ti - Single|2024|clase social,política|Rels B & Lia Kali
M|LA REINA - Single|2024|intimidad,arte|Lola Indigo
M|1000COSAS - Single|2024|intimidad,arte|Lola Indigo & Manuel Turizo
M|Duro De Verdad pt.2 - Single|2024|arte,tradición|Los Sufridos & Bad Gyal
M|electric bby - Single|2024|arte,tradición|rusowsky & DELLAFUENTE
M|neo roneo - Single|2024|arte,tradición|rusowsky & LATIN MAFIA
M|Bodhiria|2024|intimidad,arte|Judeline
M|mangata - Single|2024|arte,tradición|Judeline
M|INRI - Single|2024|arte,tradición|Judeline
M|zarcillos de plata - Single|2024|intimidad,arte|Judeline
M|Lentamente|2024|intimidad,arte|Sílvia Pérez Cruz & Juan Falú
M|FIGURANTES|2024|arte,intimidad|Vetusta Morla
M|Contradicción - Single|2024|arte,tensión|Love of Lesbian & Rigoberta Bandini
M|El Último Día de Nuestras Vidas|2024|intimidad,arte|Dani Martín
M|Ester Expósito - Single|2024|intimidad,arte|Dani Martín
M|Estopía|2024|intimidad,arte|Estopa
M|Amapola - Single|2024|arte,intimidad|Natanael Cano & Nueva H
M|YCQVM - Single|2024|arte,intimidad|Nueva H & Natanael Cano
M|Ya Te Olvide - Single|2024|arte,tradición|Natanael Cano
M|Giza - Single|2024|arte,tradición|Natanael Cano & Oscar Maydon
M|Amor Eterno - Single|2024|arte,intimidad|Natanael Cano
M|XQ ERES ASÍ - Single|2024|arte,tradición|Álvaro Díaz & Nathy Peluso
M|BYAK - Single|2024|arte,tradición|Álvaro Díaz & Rauw Alejandro
M|Hermosa Casualidad - Single|2024|intimidad,arte|Sen Senra & Aitana
M|Mal de amores|2024|clase social,política|Natos y Waor
M|Mirá de gitano - Single|2024|clase social,política|Ayax y Prok, Dollar Selmouni & Blasfem
M|DTS - Single|2024|clase social,política|Ayax y Prok
M|Pizzas para Donatello - Single|2024|clase social,política|Ayax y Prok & Blasfem
M|La Orilla - Single|2024|arte,tensión|Viva Suecia
M|La Torre Picasso - Single|2024|arte,tensión|Arde Bogotá
M|La Salvación - Single|2024|arte,tensión|Arde Bogotá & Bunbury
M|Flores de Venganza - Single|2024|arte,tensión|Arde Bogotá
M|DONDE QUIERO ESTAR|2023|clase social,política|Quevedo
M|Columbia - Single|2023|arte,tradición|Quevedo
M|Buenas - Single|2023|arte,tradición|Quevedo & SAIKO
M|Antidepresivos - Single|2023|arte,tradición|SAIKO
M|Bandidona - Single|2023|arte,tradición|SAIKO
M|Sikora - Single|2023|arte,tradición|SAIKO & The Prodigiez
M|Supernova - Single|2023|arte,tradición|SAIKO
M|Arena y Sal - Single|2023|arte,tradición|Omar Montes, SAIKO & Tunvao
M|Café Malibú - Single|2023|arte,tradición|Sech, Mora & SAIKO
M|PIRIBIRI - Single|2023|clase social,política|JC Reyes & Pedro Calderón
M|A 300 - Single|2023|clase social,política|JC Reyes & Pedro Calderón
M|CHULA - Single|2023|clase social,política|JC Reyes
M|PLAYA X PLAYA - Single|2023|arte,tradición|La Pantera & Bluefire
M|bellodrama|2023|intimidad,arte|Ana Mena
M|Madrid City - Single|2023|intimidad,arte|Ana Mena
M|Un Clásico - Single|2023|intimidad,arte|Ana Mena
M|Montecarlo - Single|2023|clase social,política|Natos y Waor, Delaossa & Ill Pekeño
M|miamor - Single|2023|intimidad,arte|Aitana & Rels B
M|lo que hay x aquí - Single|2023|arte,tradición|Rels B
M|Casanova - Single|2023|calma,arte,intimidad|Soolking, Lola Indigo & Rvfv
M|LLYLM - Single|2023|intimidad,arte|ROSALÍA
M|Chulo - Single|2023|arte,tradición|Bad Gyal
M|CASANOVA (DELUXE)|2023|clase social,política|Recycled J
M|CASANOVA|2023|clase social,política|Recycled J
M|150 CANCIONES - Single|2023|clase social,política|Recycled J & Selecta
M|CASANOVA - Single|2023|clase social,política|Recycled J
M|RUMBO FIJO - Single|2023|clase social,política|FERNANDOCOSTA
M|Te conocí bailando - Single|2023|clase social,política|Lia Kali, FERNANDOCOSTA & Toni Anzis
M|PAZ PLAN & PAN - Single|2023|clase social,política|AyoLion & Cruz Cafuné
M|CANIJO - Single|2023|arte,tradición|Judeline
M|Toda la vida, un día|2023|intimidad,arte|Sílvia Pérez Cruz
M|Salitre - Single|2023|intimidad,arte|Manuel Carrasco & Camilo
M|20 Años Sin Noticias|2023|intimidad,arte|Melendi
M|O Me Voy O Te Vas - Single|2023|arte,tradición|Natanael Cano
M|QUIZÁS SI QUIZÁS NO - Single|2023|arte,tradición|Álvaro Díaz & Quevedo
M|1000CANCIONES - Single|2023|arte,tradición|Álvaro Díaz & Sen Senra
M|FATAL FANTASSY - Single|2023|arte,tradición|Álvaro Díaz & Tainy
M|PO2054AZ, Vol. 1|2023|intimidad,arte|Sen Senra
M|Uno De Eses Gatos - Single|2023|intimidad,arte|Sen Senra & Sky Rompiendo
M|DUBAI - Single|2023|clase social,política|Trueno & Beny Jr
M|Gold Diggers - Single|2023|clase social,política|Al Safir & Natos y Waor
M|Kurosawa - Single|2023|clase social,política|Prok, Akapellah & Ayax y Prok
M|El cuerpo del delito - Single|2023|clase social,política|Ayax y Prok & Delex on da track
M|Cruella - Single|2023|arte,tradición|Ayax y Prok & Blasfem
M|COWBOYS DE LA A3|2023|arte,tensión|Arde Bogotá
M|Los Perros (Andres Campo & K-Style Remix) - Single|2023|arte,intimidad|Arde Bogotá
M|Los Perros - Single|2023|arte,tensión,intimidad|Arde Bogotá
M|De Todo un Poco|2027|intimidad,arte|Ricardo Arjona
M|EL GREEN PRINT: La Saga (Disc 3) - BABYXXITA MOR - EP|2026|arte,tradición|Feid & Álvaro Díaz
M|FLOREXER - Single|2026|arte,tradición|Feid & Silvestre
M|A Veces Solo Me Divierto|2026|arte,tradición|Duki
M|Tremendo Desastre - Single|2026|arte,tradición|Myke Towers & Rauw Alejandro
M|AGUA - Single|2026|intimidad,arte|Maluma & Shakira
M|Dai Dai - Single|2026|intimidad,arte|Shakira & Burna Boy
M|Loco x Volver (Versión Salsa) - Single|2026|intimidad,arte|Maluma & Grupo Niche
M|La Jangada|2026|arte,tensión|Milo j
M|Live From NPR's Tiny Desk|2026|arte,tensión|Milo j
M|Apambichao, Vol. 2|2026|arte,tradición|Manuel Turizo
M|Para Cuando Sean Mayores|2026|intimidad,arte|Camilo
M|Pensando En Ti - Single|2026|arte,tradición|Xavi & De La Rose
M|Malas Mañas - Single|2026|arte,tradición|Kenia Os & Xavi
M|GRUPO FRONTERA - LIVE FROM RED ROCKS (LIVE)|2026|arte,intimidad|Grupo Frontera
M|PREGÚNTALE - Single|2026|arte,intimidad|Edgar Barrera, Keityn, Grupo Frontera & Grupo Firme
M|DEPR</3$$ED MFKZ|2026|arte,tradición|Junior H & Gael Valenzuela
M|MI GATA - Single|2026|arte,tradición|Junior H & Gael Valenzuela
M|Dos Amantes - Single|2026|intimidad,arte|TINI & Ulises Bueno
M|Pa' Él - Single|2026|arte,tradición|Los Ángeles Azules & TINI
M|TÚ SIN YO (Live) - Single|2026|arte,tradición|Maria Becerra
M|Give To Life Remix - Single|2026|arte,intimidad|Julian Marley & Danny Ocean
M|Amor Factura - Single|2026|intimidad,arte|Ricardo Arjona & Grupo Firme
M|BODYPAINTING - Single|2026|intimidad,arte|Emilia
M|Me Despido - Single|2026|intimidad,arte|Luis Fonsi
M|CAMBIARÉ - Single|2026|intimidad,arte|Luis Fonsi & Feid
M|Norteña|2026|arte,tradición|Julieta Venegas
M|SE LO JURO MOR - Single|2025|arte,tradición|Feid
M|Alley Oop - Single|2025|clase social,política|Nigo, Peso Pluma & Duki
M|Milagros - Single|2025|arte,tradición|KAROL G
M|J Balvin: Bzrp Music Sessions, Vol. 62/66 - Single|2025|arte,tradición|Bizarrap & J Balvin
M|Daddy Yankee: Bzrp Music Sessions, Vol. 0/66 - Single|2025|arte,tradición|Bizarrap & Daddy Yankee
M|La Vida Era Más Corta|2025|arte,tensión|Milo j
M|Bajo De La Piel - Single|2025|intimidad,arte|Milo j
M|LO QUE ME CAUSA - Single|2025|intimidad,arte|Milo j & TINI
M|Hiekka - Single|2025|arte,tradición|Nicky Jam & Beéle
M|Priti - Single|2025|intimidad,arte|Danny Ocean & Sech
M|En Privado - Single|2025|arte,tradición|Xavi & Manuel Turizo
M|El Malo - Single|2025|arte,intimidad|Xavi
M|No Capea - Single|2025|arte,intimidad|Xavi & Grupo Frontera
M|Niña Mala - Single|2025|intimidad,arte|Xavi & Omar Montes
M|Bien Pedos - Single|2025|arte,tradición|Xavi & Kapo
M|Hoy no me siento bien - Single|2025|intimidad,arte|Alejandro Sanz & Grupo Frontera
M|Culpable - Single|2025|arte,tradición|Junior H
M|QUE HACES - Single|2025|arte,tradición|Becky G & Manuel Turizo
M|Natti Natasha en Amargue|2025|intimidad,arte|NATTI NATASHA
M|Motinha 2.0 (Mete Marcha) [Remix] - Single|2025|intimidad,arte|DENNIS, Luísa Sonza & Emilia
M|Genio Atrapado - Single|2025|arte,tradición|Emilia
M|A Tu Manera - Single|2024|arte,tradición|Junior H & Peso Pluma
M|HUMO - Single|2024|arte,tradición|Chencho Corleone & Peso Pluma
M|La Intención - Single|2024|arte,intimidad|Christian Nodal & Peso Pluma
M|Santa - Single|2024|arte,tradición|Rvssian, Rauw Alejandro & Ayra Starr
M|Cosas Pendientes - Single|2024|intimidad,arte|Maluma
M|Si Antes Te Hubiera Conocido - Single|2024|arte,tradición|KAROL G
M|CONTIGO - Single|2024|arte,tradición|KAROL G & Tiësto
M|Luck Ra: Bzrp Music Sessions, Vol. 61/66 - Single|2024|intimidad,arte|Bizarrap & Luck Ra
M|Young Miko: Bzrp Music Sessions, Vol. 58/66 - Single|2024|arte,tradición|Bizarrap & Young Miko
M|Mi Corazón - Single|2024|arte,tradición|Tiago PZK
M|Mi Cuarto - Single|2024|arte,tradición|Tiago PZK & Rels B
M|buen día portación de rostro - Single|2024|arte,tradición|Milo j
M|Carta de Despedida - Single|2024|arte,tradición|LIT killah, Milo j & RONNY J
M|ÁNGEL - Single|2024|arte,intimidad|Grupo Frontera & Romeo Santos
M|Una Vida Pasada - Single|2024|intimidad,arte|Camilo & Carin leon
M|OOTD - Single|2024|arte,intimidad|Xavi
M|Corazón de Piedra - Single|2024|arte,intimidad|Xavi
M|Hecha Pa' Mi - Single|2024|arte,intimidad|Grupo Frontera
M|Volver Al Futuro - Single|2024|arte,intimidad|Oscar Maydon & Junior H
M|Un Desperdicio - Single|2024|arte,intimidad|Rels B & Junior H
M|un mechón de pelo|2024|arte,tensión|TINI
M|WE PRAY (TINI Version) - Single|2024|arte,intimidad|Coldplay, Little Simz, Burna Boy, Elyanna & TINI
M|Imagínate - Single|2024|intimidad,arte|Danny Ocean & Kapo
M|La_Playlist.mpeg - Single|2024|intimidad,arte|Emilia
M|Perdonarte, ¿Para Qué? - Single|2024|arte,tradición|Los Ángeles Azules & Emilia
M|JET_Set.mp3 - Single|2024|intimidad,arte|Emilia & Nathy Peluso
M|El Viaje|2024|intimidad,arte|Luis Fonsi
M|A Dónde Va El Viento (Canción de la Serie Original de Prime) - Single|2024|intimidad,arte|Julieta Venegas
M|Niña Bonita - Single|2023|arte,tradición|Feid & Sean Paul
M|Por las Noches (Remix) - Single|2023|intimidad,arte|Peso Pluma & NICKI NICOLE
M|El Azul - Single|2023|arte,tradición|Junior H & Peso Pluma
M|CHANEL - Single|2023|arte,intimidad|Becky G & Peso Pluma
M|Ella Baila Sola - Single|2023|arte,intimidad|Eslabon Armado & Peso Pluma
M|PLEBADA - Single|2023|arte,tradición|El Alfa & Peso Pluma
M|LA CHAMBA - Single|2023|arte,tradición|Arcángel & Peso Pluma
M|RR - Single|2023|intimidad,arte|ROSALÍA & Rauw Alejandro
M|Shakira: Bzrp Music Sessions, Vol. 53/66|2023|arte,tradición|Bizarrap & Shakira
M|Acróstico - Single|2023|intimidad,arte|Shakira
M|COCO LOCO - Single|2023|intimidad,arte|Maluma
M|Arcángel: Bzrp Music Sessions, Vol. 54/66|2023|arte,tradición|Bizarrap & Arcángel
M|un x100to - Single|2023|arte,intimidad|Grupo Frontera & Bad Bunny
M|Me Enteré - Single|2023|arte,tradición|Tiago PZK & TINI
M|ELLA TIENE - Single|2023|arte,tradición|Nathy Peluso & Tiago PZK
M|Rincón - Single|2023|calma,arte,intimidad|Milo j
M|Milo J: Bzrp Music Sessions, Vol. 57/66 - Single|2023|arte,tradición|Bizarrap & Milo j
M|Rara Vez - Single|2023|arte,tradición|Taiu & Milo j
M|MORNING - Single|2023|clase social,política|Milo j
M|Me EnRD - Single|2023|intimidad,arte|Prince Royce
M|Copa Vacía - Single|2023|arte,tradición|Shakira & Manuel Turizo
M|El Merengue - Single|2023|intimidad,arte|Marshmello & Manuel Turizo
M|VAGABUNDO - Single|2023|intimidad,arte|Sebastián Yatra, Manuel Turizo & Beéle
M|La Diabla - Single|2023|arte,intimidad|Xavi
M|Poco A Poco - Single|2023|arte,intimidad|Xavi & Los Dareyes De La Sierra
M|Pa amb Oli I Sal - Single|2023|intimidad,arte|ZETAK, Suu & Xavi (Blaumut)
M|DE LUNES A LUNES - Single|2023|arte,intimidad|Manuel Turizo & Grupo Frontera
M|El Comienzo (Apple Music Edition)|2023|arte,intimidad|Grupo Frontera
M|OJITOS ROJOS (feat. Ke personajes) - Single|2023|arte,intimidad|Grupo Frontera
M|Frágil - Single|2023|arte,intimidad|Yahritza Y Su Esencia & Grupo Frontera
M|Abcdario - Single|2023|arte,intimidad|Eden Muñoz & Junior H
M|Ya Corazón - Single|2023|arte,intimidad|Gabito Ballesteros & Junior H
M|Mafiosa - Single|2023|arte,tradición|Grupo Marca Registrada & Junior H
M|Fin de Semana - Single|2023|arte,intimidad|Oscar Maydon & Junior H
M|Arranca (feat. Omega) - Single|2023|arte,tradición|Becky G
M|Cupido|2023|intimidad,arte|TINI
M|CORAZÓN VACÍO - Single|2023|arte,tradición|Maria Becerra
M|ASI ES LA VIDA - Single|2023|intimidad,arte|Enrique Iglesias & Maria Becerra
M|CARACAS EN EL 2000 - Single|2023|arte,tradición|ELENA ROSE, Danny Ocean & Jerry Di
M|.mp3|2023|intimidad,arte|Emilia
M|GTA.mp3 - Single|2023|intimidad,arte|Emilia
M|CORAZONES ROTOS - Single|2023|arte,tradición|Lola Indigo & Luis Fonsi
M|Qué Más Da - Single|2023|intimidad,arte|Rigoberta Bandini & Julieta Venegas`;
const C = CATALOG.split('\n').filter(Boolean).map((l, id) => {
  const p = l.split('|');
  return {id, k:p[0], t:p[1], y:+p[2], g:p[3].split(','), a:p[4] || ''};
});
/* Portadas verificadas una a una contra la ficha (titulo, año y, en discos, artista).
   Solo se pinta la portada si es la de esa entrada exacta; si no, el titulo sobre color. */
const COVERS = {"6":"https://static.tvmaze.com/uploads/images/original_untouched/326/816434.jpg","7":"https://static.tvmaze.com/uploads/images/original_untouched/192/482341.jpg","8":"https://static.tvmaze.com/uploads/images/original_untouched/548/1371406.jpg","9":"https://static.tvmaze.com/uploads/images/original_untouched/564/1410775.jpg","302":"https://static.tvmaze.com/uploads/images/original_untouched/4/11341.jpg","303":"https://static.tvmaze.com/uploads/images/original_untouched/504/1260189.jpg","304":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg","305":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253515.jpg","306":"https://static.tvmaze.com/uploads/images/original_untouched/2/5589.jpg","307":"https://static.tvmaze.com/uploads/images/original_untouched/503/1259794.jpg","308":"https://static.tvmaze.com/uploads/images/original_untouched/0/1389.jpg","309":"https://static.tvmaze.com/uploads/images/original_untouched/4/11724.jpg","310":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253509.jpg","311":"https://static.tvmaze.com/uploads/images/original_untouched/55/138892.jpg","312":"https://static.tvmaze.com/uploads/images/original_untouched/2/5480.jpg","313":"https://static.tvmaze.com/uploads/images/original_untouched/6/15172.jpg","314":"https://static.tvmaze.com/uploads/images/original_untouched/6/15762.jpg","315":"https://static.tvmaze.com/uploads/images/original_untouched/397/992910.jpg","316":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253511.jpg","317":"https://static.tvmaze.com/uploads/images/original_untouched/0/2245.jpg","318":"https://static.tvmaze.com/uploads/images/original_untouched/0/2313.jpg","319":"https://static.tvmaze.com/uploads/images/original_untouched/496/1242352.jpg","320":"https://static.tvmaze.com/uploads/images/original_untouched/398/996733.jpg","321":"https://static.tvmaze.com/uploads/images/original_untouched/564/1411764.jpg","322":"https://static.tvmaze.com/uploads/images/original_untouched/453/1134275.jpg","323":"https://static.tvmaze.com/uploads/images/original_untouched/455/1138151.jpg","324":"https://static.tvmaze.com/uploads/images/original_untouched/397/994197.jpg","325":"https://static.tvmaze.com/uploads/images/original_untouched/632/1580063.jpg","326":"https://static.tvmaze.com/uploads/images/original_untouched/193/482599.jpg","327":"https://static.tvmaze.com/uploads/images/original_untouched/625/1563397.jpg","328":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253490.jpg","329":"https://static.tvmaze.com/uploads/images/original_untouched/490/1226764.jpg","330":"https://static.tvmaze.com/uploads/images/original_untouched/156/391025.jpg","331":"https://static.tvmaze.com/uploads/images/original_untouched/196/490640.jpg","332":"https://static.tvmaze.com/uploads/images/original_untouched/62/156270.jpg","333":"https://static.tvmaze.com/uploads/images/original_untouched/398/996611.jpg","334":"https://static.tvmaze.com/uploads/images/original_untouched/498/1246087.jpg","335":"https://static.tvmaze.com/uploads/images/original_untouched/48/122213.jpg","336":"https://static.tvmaze.com/uploads/images/original_untouched/171/428042.jpg","337":"https://static.tvmaze.com/uploads/images/original_untouched/179/448007.jpg","338":"https://static.tvmaze.com/uploads/images/original_untouched/405/1014385.jpg","339":"https://static.tvmaze.com/uploads/images/original_untouched/1/4886.jpg","340":"https://static.tvmaze.com/uploads/images/original_untouched/199/499692.jpg","341":"https://static.tvmaze.com/uploads/images/original_untouched/405/1012593.jpg","342":"https://static.tvmaze.com/uploads/images/original_untouched/641/1604425.jpg","343":"https://static.tvmaze.com/uploads/images/original_untouched/9/22970.jpg","344":"https://static.tvmaze.com/uploads/images/original_untouched/189/472887.jpg","345":"https://static.tvmaze.com/uploads/images/original_untouched/206/517241.jpg","346":"https://static.tvmaze.com/uploads/images/original_untouched/6/17102.jpg","347":"https://static.tvmaze.com/uploads/images/original_untouched/4/11842.jpg","349":"https://static.tvmaze.com/uploads/images/original_untouched/481/1204341.jpg","350":"https://static.tvmaze.com/uploads/images/original_untouched/2/5134.jpg","351":"https://static.tvmaze.com/uploads/images/original_untouched/467/1167896.jpg","352":"https://static.tvmaze.com/uploads/images/original_untouched/338/846049.jpg","353":"https://static.tvmaze.com/uploads/images/original_untouched/500/1250735.jpg","354":"https://static.tvmaze.com/uploads/images/original_untouched/83/207960.jpg","355":"https://static.tvmaze.com/uploads/images/original_untouched/636/1592247.jpg","356":"https://static.tvmaze.com/uploads/images/original_untouched/437/1093345.jpg","357":"https://static.tvmaze.com/uploads/images/original_untouched/31/78286.jpg","358":"https://static.tvmaze.com/uploads/images/original_untouched/485/1213250.jpg","359":"https://static.tvmaze.com/uploads/images/original_untouched/311/778348.jpg","360":"https://static.tvmaze.com/uploads/images/original_untouched/405/1012627.jpg","361":"https://static.tvmaze.com/uploads/images/original_untouched/626/1566363.jpg","362":"https://static.tvmaze.com/uploads/images/original_untouched/641/1604427.jpg","363":"https://static.tvmaze.com/uploads/images/original_untouched/637/1594614.jpg","364":"https://static.tvmaze.com/uploads/images/original_untouched/633/1584696.jpg","365":"https://static.tvmaze.com/uploads/images/original_untouched/2/6140.jpg","366":"https://static.tvmaze.com/uploads/images/original_untouched/221/554447.jpg","367":"https://static.tvmaze.com/uploads/images/original_untouched/178/446548.jpg","368":"https://static.tvmaze.com/uploads/images/original_untouched/11/27792.jpg","369":"https://static.tvmaze.com/uploads/images/original_untouched/11/27814.jpg","370":"https://static.tvmaze.com/uploads/images/original_untouched/29/74582.jpg","371":"https://static.tvmaze.com/uploads/images/original_untouched/485/1214095.jpg","372":"https://static.tvmaze.com/uploads/images/original_untouched/632/1582290.jpg","373":"https://static.tvmaze.com/uploads/images/original_untouched/508/1270295.jpg","374":"https://static.tvmaze.com/uploads/images/original_untouched/504/1262352.jpg","375":"https://static.tvmaze.com/uploads/images/original_untouched/579/1448426.jpg","377":"https://static.tvmaze.com/uploads/images/original_untouched/461/1154695.jpg","379":"https://static.tvmaze.com/uploads/images/original_untouched/376/940830.jpg","380":"https://static.tvmaze.com/uploads/images/original_untouched/529/1324751.jpg","381":"https://static.tvmaze.com/uploads/images/original_untouched/62/155947.jpg","382":"https://static.tvmaze.com/uploads/images/original_untouched/247/617874.jpg","383":"https://static.tvmaze.com/uploads/images/original_untouched/9/23740.jpg","384":"https://static.tvmaze.com/uploads/images/original_untouched/469/1172617.jpg","385":"https://static.tvmaze.com/uploads/images/original_untouched/23/57833.jpg","386":"https://static.tvmaze.com/uploads/images/original_untouched/279/698224.jpg","387":"https://static.tvmaze.com/uploads/images/original_untouched/280/700805.jpg","388":"https://static.tvmaze.com/uploads/images/original_untouched/249/624534.jpg","389":"https://static.tvmaze.com/uploads/images/original_untouched/80/202390.jpg","390":"https://static.tvmaze.com/uploads/images/original_untouched/622/1555526.jpg","391":"https://static.tvmaze.com/uploads/images/original_untouched/24/60289.jpg","392":"https://static.tvmaze.com/uploads/images/original_untouched/163/409452.jpg","393":"https://static.tvmaze.com/uploads/images/original_untouched/629/1574642.jpg","394":"https://static.tvmaze.com/uploads/images/original_untouched/631/1577677.jpg","395":"https://static.tvmaze.com/uploads/images/original_untouched/621/1554643.jpg","396":"https://static.tvmaze.com/uploads/images/original_untouched/632/1580985.jpg","397":"https://static.tvmaze.com/uploads/images/original_untouched/473/1184173.jpg","398":"https://static.tvmaze.com/uploads/images/original_untouched/331/828786.jpg","400":"https://static.tvmaze.com/uploads/images/original_untouched/18/45415.jpg","401":"https://static.tvmaze.com/uploads/images/original_untouched/277/694009.jpg","402":"https://static.tvmaze.com/uploads/images/original_untouched/189/473908.jpg","403":"https://static.tvmaze.com/uploads/images/original_untouched/249/623354.jpg","404":"https://static.tvmaze.com/uploads/images/original_untouched/483/1209495.jpg","405":"https://static.tvmaze.com/uploads/images/original_untouched/621/1552657.jpg","406":"https://static.tvmaze.com/uploads/images/original_untouched/235/589616.jpg","407":"https://static.tvmaze.com/uploads/images/original_untouched/540/1350132.jpg","409":"https://static.tvmaze.com/uploads/images/original_untouched/239/599956.jpg","410":"https://static.tvmaze.com/uploads/images/original_untouched/498/1246083.jpg","411":"https://static.tvmaze.com/uploads/images/original_untouched/354/885283.jpg","412":"https://static.tvmaze.com/uploads/images/original_untouched/75/188991.jpg","413":"https://static.tvmaze.com/uploads/images/original_untouched/6/16957.jpg","414":"https://static.tvmaze.com/uploads/images/original_untouched/1/3655.jpg","415":"https://static.tvmaze.com/uploads/images/original_untouched/146/366911.jpg","416":"https://static.tvmaze.com/uploads/images/original_untouched/498/1245275.jpg","417":"https://static.tvmaze.com/uploads/images/original_untouched/0/2330.jpg","418":"https://static.tvmaze.com/uploads/images/original_untouched/4/11284.jpg","419":"https://static.tvmaze.com/uploads/images/original_untouched/80/201679.jpg","420":"https://static.tvmaze.com/uploads/images/original_untouched/42/105696.jpg","421":"https://static.tvmaze.com/uploads/images/original_untouched/444/1111650.jpg","0":"https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1":"https://upload.wikimedia.org/wikipedia/en/6/64/The_Square_%282017_film%29_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","2":"https://upload.wikimedia.org/wikipedia/en/7/78/Toni_Erdmann.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","3":"https://upload.wikimedia.org/wikipedia/en/6/6a/Synecdoche%2C_New_York_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","4":"https://upload.wikimedia.org/wikipedia/en/d/d4/Nightcrawlerfilm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","5":"https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","10":"https://upload.wikimedia.org/wikipedia/en/c/ca/The_Act_of_Killing_%282012_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","11":"https://upload.wikimedia.org/wikipedia/en/5/54/Man_on_wire_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","12":"https://upload.wikimedia.org/wikipedia/en/6/69/The_Thin_Blue_Line_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","13":"https://upload.wikimedia.org/wikipedia/en/5/5e/HyperNormalisation.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","35":"https://upload.wikimedia.org/wikipedia/en/2/2b/Volver_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","39":"https://upload.wikimedia.org/wikipedia/en/e/ec/Magical_Girl_%28film%29_POSTER.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","41":"https://upload.wikimedia.org/wikipedia/en/6/68/Alcarr%C3%A0s.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","45":"https://upload.wikimedia.org/wikipedia/en/a/a1/La_comunidad_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","49":"https://upload.wikimedia.org/wikipedia/en/9/9f/Viridiana_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","52":"https://upload.wikimedia.org/wikipedia/en/6/63/Y_tu_mam%C3%A1_tambi%C3%A9n_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","57":"https://upload.wikimedia.org/wikipedia/en/4/4b/Amores_Perros_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","59":"https://upload.wikimedia.org/wikipedia/en/3/3e/Biutiful_%282010_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","78":"https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","79":"https://upload.wikimedia.org/wikipedia/en/0/03/Godfather_part_ii.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","80":"https://upload.wikimedia.org/wikipedia/en/c/c2/Apocalypse_Now_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","81":"https://upload.wikimedia.org/wikipedia/en/3/33/Taxi_Driver_%281976_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","82":"https://upload.wikimedia.org/wikipedia/en/5/5f/Raging_Bull_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","83":"https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","84":"https://upload.wikimedia.org/wikipedia/en/1/11/2001_A_Space_Odyssey_%281968%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","85":"https://upload.wikimedia.org/wikipedia/en/7/73/A_Clockwork_Orange_%281971%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","86":"https://upload.wikimedia.org/wikipedia/en/e/ee/Barry_Lyndon_A.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","87":"https://upload.wikimedia.org/wikipedia/en/1/1d/The_Shining_%281980%29_U.K._release_poster_-_The_tide_of_terror_that_swept_America_IS_HERE.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","88":"https://upload.wikimedia.org/wikipedia/en/7/73/Eyes_Wide_Shut_%281999%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","89":"https://upload.wikimedia.org/wikipedia/en/3/38/Chinatownposter1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","90":"https://upload.wikimedia.org/wikipedia/commons/3/38/Rear_Window_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","91":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Northbynorthwest1.jpg/960px-Northbynorthwest1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","92":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Citizen_Kane_poster%2C_1941_%28Style_B%2C_unrestored%29.jpg/960px-Citizen_Kane_poster%2C_1941_%28Style_B%2C_unrestored%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","93":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Some_Like_It_Hot_%281959_poster%29.png/960px-Some_Like_It_Hot_%281959_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","94":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/The_Apartment_%281960_poster%29.jpg/960px-The_Apartment_%281960_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","95":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/12_Angry_Men_%281957_film_poster%29.jpg/960px-12_Angry_Men_%281957_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","96":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/To_Kill_a_Mockingbird_%281963_US_theatrical_poster%29.jpg/960px-To_Kill_a_Mockingbird_%281963_US_theatrical_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","97":"https://upload.wikimedia.org/wikipedia/en/a/a2/Once_upon_a_Time_in_the_West.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","98":"https://upload.wikimedia.org/wikipedia/en/4/45/Good_the_bad_and_the_ugly_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","99":"https://upload.wikimedia.org/wikipedia/en/9/9f/Blade_Runner_%281982_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","100":"https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","101":"https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","102":"https://upload.wikimedia.org/wikipedia/en/c/ca/Die_Hard_%281988_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","103":"https://upload.wikimedia.org/wikipedia/en/6/6c/Heatposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","105":"https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","106":"https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","107":"https://upload.wikimedia.org/wikipedia/en/c/c7/Memento_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","108":"https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","109":"https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","110":"https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","111":"https://upload.wikimedia.org/wikipedia/en/0/01/Reservoir_Dogs.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","112":"https://upload.wikimedia.org/wikipedia/en/8/89/Jackie_Brown_%281997%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","114":"https://upload.wikimedia.org/wikipedia/en/c/c3/Inglourious_Basterds_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","115":"https://upload.wikimedia.org/wikipedia/en/a/a6/Once_Upon_a_Time_in_Hollywood_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","116":"https://upload.wikimedia.org/wikipedia/en/8/8b/No_Country_for_Old_Men_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","117":"https://upload.wikimedia.org/wikipedia/en/3/33/Fargo_%281996_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","118":"https://upload.wikimedia.org/wikipedia/en/3/35/Biglebowskiposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","119":"https://upload.wikimedia.org/wikipedia/en/1/1b/BartonFink.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","120":"https://upload.wikimedia.org/wikipedia/en/7/75/A_Serious_Man_%282009%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","121":"https://upload.wikimedia.org/wikipedia/en/d/df/Inside_Llewyn_Davis_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","122":"https://upload.wikimedia.org/wikipedia/en/d/da/There_Will_Be_Blood_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","123":"https://upload.wikimedia.org/wikipedia/en/d/dc/Boogie_Nights_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","124":"https://upload.wikimedia.org/wikipedia/en/1/1e/Phantom_Thread.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","125":"https://upload.wikimedia.org/wikipedia/en/6/60/Punch-Drunk_Love_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","126":"https://upload.wikimedia.org/wikipedia/en/f/fd/Blue_Velvet_%281986%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","127":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Eraserhead_-_Filmex_%2777_poster.jpg/960px-Eraserhead_-_Filmex_%2777_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","128":"https://upload.wikimedia.org/wikipedia/en/4/45/In_the_Mood_for_Love_movie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","129":"https://upload.wikimedia.org/wikipedia/en/c/c0/Chungking_Express.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","130":"https://upload.wikimedia.org/wikipedia/en/0/04/Fallen-Angels-Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","131":"https://upload.wikimedia.org/wikipedia/en/6/67/Oldboykoreanposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","132":"https://upload.wikimedia.org/wikipedia/en/0/01/Salinui-chueok-south-korean-movie-poster-md.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","133":"https://upload.wikimedia.org/wikipedia/en/a/a2/The_Handmaiden_film.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","134":"https://upload.wikimedia.org/wikipedia/en/8/82/Decision_to_Leave_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","135":"https://upload.wikimedia.org/wikipedia/en/f/fe/Poetry_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","136":"https://upload.wikimedia.org/wikipedia/en/4/4c/Secret_Sunshine.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","137":"https://upload.wikimedia.org/wikipedia/en/b/be/Still_Walking_%28film%29_POSTER.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","138":"https://upload.wikimedia.org/wikipedia/en/3/3d/Drive_My_Car_movie_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","139":"https://upload.wikimedia.org/wikipedia/en/c/c9/Perfect_Days_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","140":"https://upload.wikimedia.org/wikipedia/en/c/c8/Seven_Samurai_Poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","141":"https://upload.wikimedia.org/wikipedia/commons/6/61/Rashomon_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","142":"https://upload.wikimedia.org/wikipedia/en/3/3a/Ikiru_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","143":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Tokyo_monogatari_poster.jpg/960px-Tokyo_monogatari_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","144":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Chish%C5%AB_Ry%C5%AB%2C_Setsuko_Hara_and_Yumeji_Tsukioka_in_Late_Spring%2C_1949.jpg/960px-Chish%C5%AB_Ry%C5%AB%2C_Setsuko_Hara_and_Yumeji_Tsukioka_in_Late_Spring%2C_1949.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","145":"https://upload.wikimedia.org/wikipedia/en/1/11/Woman_in_the_Dunes_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","146":"https://upload.wikimedia.org/wikipedia/en/5/50/Kagemusha_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","147":"https://upload.wikimedia.org/wikipedia/en/8/8c/Princess_Mononoke_Japanese_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","148":"https://upload.wikimedia.org/wikipedia/en/0/02/My_Neighbor_Totoro_-_Tonari_no_Totoro_%28Movie_Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","149":"https://upload.wikimedia.org/wikipedia/en/a/a5/Grave_of_the_Fireflies_Japanese_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","150":"https://upload.wikimedia.org/wikipedia/en/c/ca/Ghostintheshellposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","151":"https://upload.wikimedia.org/wikipedia/en/2/2a/Perfectblueposter.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","152":"https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","153":"https://upload.wikimedia.org/wikipedia/en/6/66/Weathering_with_You_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","154":"https://upload.wikimedia.org/wikipedia/en/a/a3/Kaze_Tachinu_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","155":"https://upload.wikimedia.org/wikipedia/en/f/f9/Quatre_coups2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","156":"https://upload.wikimedia.org/wikipedia/en/2/28/LeSamourai.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","157":"https://upload.wikimedia.org/wikipedia/en/8/80/Rifififrenchposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","158":"https://upload.wikimedia.org/wikipedia/en/0/08/ARMY_OF_SHADOWS_1SH.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","159":"https://upload.wikimedia.org/wikipedia/en/f/f4/SalairedelapeurR350.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","161":"https://upload.wikimedia.org/wikipedia/en/c/c8/Playtimeoriginalposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","162":"https://upload.wikimedia.org/wikipedia/en/c/cc/Mononcle_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","163":"https://upload.wikimedia.org/wikipedia/en/d/d3/Discreet-charm-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","164":"https://upload.wikimedia.org/wikipedia/en/e/e6/Belle_de_jour_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","166":"https://upload.wikimedia.org/wikipedia/en/9/93/The_Intouchables.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","167":"https://upload.wikimedia.org/wikipedia/en/0/01/La_Haine_%281995_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","168":"https://upload.wikimedia.org/wikipedia/en/c/cb/Portrait_of_a_Lady_on_Fire.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","169":"https://upload.wikimedia.org/wikipedia/en/0/01/Titane_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","170":"https://upload.wikimedia.org/wikipedia/en/3/39/Enter-the-void-poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","171":"https://upload.wikimedia.org/wikipedia/en/4/40/City_of_lost_children_french_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","172":"https://upload.wikimedia.org/wikipedia/en/0/04/Delicatessen2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","174":"https://upload.wikimedia.org/wikipedia/en/8/88/The_Piano_Teacher_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","175":"https://upload.wikimedia.org/wikipedia/en/3/3e/La_Vie_d%27Ad%C3%A8le_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","176":"https://upload.wikimedia.org/wikipedia/en/9/95/Amour-poster-french.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","177":"https://upload.wikimedia.org/wikipedia/en/4/46/8Mezzo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","178":"https://upload.wikimedia.org/wikipedia/en/c/c1/La_Dolce_Vita_%281960_film%29_coverart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","179":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/La_strada_ddr_poster.webp/960px-La_strada_ddr_poster.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","180":"https://upload.wikimedia.org/wikipedia/en/0/02/Nights_of_Cabiria_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","181":"https://upload.wikimedia.org/wikipedia/en/2/20/Ladri3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","182":"https://upload.wikimedia.org/wikipedia/en/6/69/UmbertoD.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","183":"https://upload.wikimedia.org/wikipedia/en/2/28/OLeopardo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","184":"https://upload.wikimedia.org/wikipedia/en/2/29/Investigation_of_a_Citizen_Above_Suspicion_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","185":"https://upload.wikimedia.org/wikipedia/en/7/78/The_Conformist_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","186":"https://upload.wikimedia.org/wikipedia/en/c/cd/SuspiriaItaly.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","187":"https://upload.wikimedia.org/wikipedia/en/0/03/Profondo_Rosso_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","188":"https://upload.wikimedia.org/wikipedia/en/1/19/The_Great_Beauty_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","189":"https://upload.wikimedia.org/wikipedia/en/7/7c/Vitaebella.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","190":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Il_Divo_2012.jpg/960px-Il_Divo_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","191":"https://upload.wikimedia.org/wikipedia/en/a/af/Una_giornata_particolare%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","192":"https://thumb.wikimedia.org/wikipedia/en/thumb/9/90/Nosferatu_poster_%28Albin_Grau%2C_1922%29_1.jpg/960px-Nosferatu_poster_%28Albin_Grau%2C_1922%29_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","193":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Das_Cabinet_des_Dr._Caligari.JPG/960px-Das_Cabinet_des_Dr._Caligari.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","194":"https://upload.wikimedia.org/wikipedia/en/7/74/Wingsofdesireposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","195":"https://upload.wikimedia.org/wikipedia/en/d/db/Paris%2C_Texas_%281984_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","196":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Aguirre%2C_The_Wrath_of_God_%28New_Yorker_Films%2C_1977%29.jpg/960px-Aguirre%2C_The_Wrath_of_God_%28New_Yorker_Films%2C_1977%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","197":"https://upload.wikimedia.org/wikipedia/en/a/ae/Fitzcarraldo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","198":"https://upload.wikimedia.org/wikipedia/en/9/9f/Leben_der_anderen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","199":"https://upload.wikimedia.org/wikipedia/en/6/63/Good_Bye_Lenin.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","200":"https://upload.wikimedia.org/wikipedia/en/f/f5/Lola_Rennt_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","201":"https://upload.wikimedia.org/wikipedia/en/d/d6/White_ribbon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","202":"https://upload.wikimedia.org/wikipedia/en/e/ea/Another_Round_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","204":"https://upload.wikimedia.org/wikipedia/en/6/69/Seventhsealposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","205":"https://upload.wikimedia.org/wikipedia/en/d/dc/Scenes_from_a_Marriage_DVD_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","206":"https://upload.wikimedia.org/wikipedia/en/f/f7/Criesandwhispers.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","207":"https://upload.wikimedia.org/wikipedia/en/3/34/Autumnsonataposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","208":"https://upload.wikimedia.org/wikipedia/en/4/4d/Letyat_Zhuravli.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","209":"https://upload.wikimedia.org/wikipedia/en/d/dd/Son_of_Saul_%28Saul_fia%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","210":"https://upload.wikimedia.org/wikipedia/en/6/66/The_Turin_Horse_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","211":"https://upload.wikimedia.org/wikipedia/en/0/06/Werckmeister_Harmonies.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","212":"https://upload.wikimedia.org/wikipedia/en/2/20/LongGoodFridayPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","213":"https://upload.wikimedia.org/wikipedia/en/9/90/Sexy_beast_ver1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","214":"https://upload.wikimedia.org/wikipedia/en/7/71/Trainspotting_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","215":"https://upload.wikimedia.org/wikipedia/en/8/88/Shallow_Grave_1994_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","216":"https://upload.wikimedia.org/wikipedia/en/e/e4/28_days_later.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","217":"https://thumb.wikimedia.org/wikipedia/en/thumb/c/c9/HotFuzzUKposter.jpg/330px-HotFuzzUKposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","218":"https://upload.wikimedia.org/wikipedia/en/8/8d/Shaun_of_the_Dead_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","219":"https://upload.wikimedia.org/wikipedia/en/9/9d/The_Lobster_%282015%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","220":"https://upload.wikimedia.org/wikipedia/en/7/78/Kill-list-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","221":"https://upload.wikimedia.org/wikipedia/en/9/91/A_Field_in_England_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","222":"https://upload.wikimedia.org/wikipedia/en/b/b2/The_Florida_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","223":"https://upload.wikimedia.org/wikipedia/en/6/69/Frances_Ha_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","224":"https://upload.wikimedia.org/wikipedia/en/5/55/MarriageStoryPoster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","225":"https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","226":"https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","227":"https://upload.wikimedia.org/wikipedia/en/4/47/Midsommar_%282019_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","228":"https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","229":"https://upload.wikimedia.org/wikipedia/en/a/a7/Uncut_Gems_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","230":"https://upload.wikimedia.org/wikipedia/en/4/4b/Good_Time_%28film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","231":"https://upload.wikimedia.org/wikipedia/en/c/c9/CallMeByYourName2017.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","232":"https://upload.wikimedia.org/wikipedia/en/1/11/Aftersun.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","233":"https://upload.wikimedia.org/wikipedia/en/2/24/The_Zone_of_Interest_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","234":"https://upload.wikimedia.org/wikipedia/en/8/88/Anatomy_of_a_Fall_%282023%29_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","235":"https://upload.wikimedia.org/wikipedia/en/b/b4/Snowpiercer_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","236":"https://upload.wikimedia.org/wikipedia/en/f/f6/Okja.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","237":"https://upload.wikimedia.org/wikipedia/en/f/fc/Children_of_men_ver4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","238":"https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","239":"https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","240":"https://upload.wikimedia.org/wikipedia/en/1/18/Harry_Potter_and_the_Prisoner_of_Azkaban_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","241":"https://upload.wikimedia.org/wikipedia/en/8/8c/The_Social_Network_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","242":"https://upload.wikimedia.org/wikipedia/en/2/2e/Moneyball_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","243":"https://upload.wikimedia.org/wikipedia/en/9/92/All_the_president%27s_men.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","244":"https://upload.wikimedia.org/wikipedia/en/a/a8/Michael_clayton.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","245":"https://upload.wikimedia.org/wikipedia/en/6/62/Margin_Call.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","246":"https://upload.wikimedia.org/wikipedia/en/1/16/The_Big_Short_%282015_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","247":"https://upload.wikimedia.org/wikipedia/en/6/65/Glengarrymovie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","248":"https://upload.wikimedia.org/wikipedia/en/5/59/Broadcast_News.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","249":"https://upload.wikimedia.org/wikipedia/en/5/55/Being_John_Malkovich_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","250":"https://upload.wikimedia.org/wikipedia/en/a/a4/Eternal_Sunshine_of_the_Spotless_Mind.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","251":"https://upload.wikimedia.org/wikipedia/en/c/cd/Trumanshow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","252":"https://upload.wikimedia.org/wikipedia/en/0/05/Gone_Girl_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","253":"https://upload.wikimedia.org/wikipedia/en/4/4b/Sicario_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","254":"https://upload.wikimedia.org/wikipedia/en/b/b0/Nocturnal_Animals_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","255":"https://upload.wikimedia.org/wikipedia/en/0/0c/American_Psycho.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","256":"https://upload.wikimedia.org/wikipedia/en/d/db/Donnie_Darko_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","257":"https://upload.wikimedia.org/wikipedia/en/9/92/Requiem_for_a_dream.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","258":"https://upload.wikimedia.org/wikipedia/en/a/a6/Boyhood_%282014%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","259":"https://upload.wikimedia.org/wikipedia/en/d/da/Before_Sunrise_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","260":"https://upload.wikimedia.org/wikipedia/en/d/d1/Before_Sunset_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","261":"https://upload.wikimedia.org/wikipedia/en/a/ad/Before_Midnight_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","262":"https://upload.wikimedia.org/wikipedia/en/4/4c/Lost_in_Translation_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","263":"https://upload.wikimedia.org/wikipedia/en/4/4f/Moonrise_Kingdom_FilmPoster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","264":"https://upload.wikimedia.org/wikipedia/en/1/1c/The_Grand_Budapest_Hotel.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","265":"https://upload.wikimedia.org/wikipedia/en/3/3b/The_Tenenbaums.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","266":"https://upload.wikimedia.org/wikipedia/en/7/78/Asteroidcity.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","267":"https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","268":"https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","269":"https://upload.wikimedia.org/wikipedia/en/2/27/The_Incredibles_%282004_animated_feature_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","270":"https://upload.wikimedia.org/wikipedia/en/0/0a/Inside_Out_%282015_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","271":"https://upload.wikimedia.org/wikipedia/en/7/7b/Shrek_%282001_animated_feature_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","272":"https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","273":"https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","274":"https://upload.wikimedia.org/wikipedia/en/9/9f/Waltz_with_Bashir_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","275":"https://upload.wikimedia.org/wikipedia/en/9/9e/Triplets_of_Belleville-Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","276":"https://upload.wikimedia.org/wikipedia/en/d/d7/Elite_Squad.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","277":"https://upload.wikimedia.org/wikipedia/en/9/92/Bacurau_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","278":"https://upload.wikimedia.org/wikipedia/en/4/41/A_Separation_%282011_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","279":"https://upload.wikimedia.org/wikipedia/en/a/aa/About_elly_xlg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","280":"https://upload.wikimedia.org/wikipedia/en/f/fc/Tasteofcherryposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","281":"https://upload.wikimedia.org/wikipedia/en/8/84/The_Wind_Will_Carry_Us_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","282":"https://upload.wikimedia.org/wikipedia/en/7/70/Theeb_Film_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","283":"https://upload.wikimedia.org/wikipedia/en/f/f4/Wadjda_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","284":"https://upload.wikimedia.org/wikipedia/en/f/fa/Paradisenowfilm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","285":"https://upload.wikimedia.org/wikipedia/en/a/a0/Incendies.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","286":"https://upload.wikimedia.org/wikipedia/en/d/d5/Mommy-by-xavier-dolan-cannes-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","287":"https://upload.wikimedia.org/wikipedia/en/d/de/Laurence_anyways.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","288":"https://upload.wikimedia.org/wikipedia/en/d/d8/CrazyFilm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","289":"https://upload.wikimedia.org/wikipedia/en/4/41/4months3weeks%262days_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","290":"https://upload.wikimedia.org/wikipedia/en/f/f8/PosterLazarescu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","291":"https://upload.wikimedia.org/wikipedia/en/7/76/Sieranevada.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","292":"https://upload.wikimedia.org/wikipedia/en/e/ef/Tokyo_Godfathers_%28Movie_Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","293":"https://upload.wikimedia.org/wikipedia/en/e/ee/Sennenyoyu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","294":"https://upload.wikimedia.org/wikipedia/en/9/9c/%C5%8Ckami_Kodomo_no_Ame_to_Yuki_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","295":"https://upload.wikimedia.org/wikipedia/en/6/68/The_Tale_of_the_Princess_Kaguya_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","296":"https://upload.wikimedia.org/wikipedia/en/4/46/OYpost.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","297":"https://upload.wikimedia.org/wikipedia/en/0/07/Kiki%27s_Delivery_Service_%28Movie%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","298":"https://upload.wikimedia.org/wikipedia/en/9/93/Whisper_of_the_Heart_%28Movie_Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","299":"https://upload.wikimedia.org/wikipedia/en/4/41/How_Do_You_Live_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","300":"https://upload.wikimedia.org/wikipedia/en/7/7f/Suzume_no_Tojimari_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","301":"https://upload.wikimedia.org/wikipedia/en/0/00/Tampopo_-_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","423":"https://upload.wikimedia.org/wikipedia/en/1/11/Chef%27s_Table.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","424":"https://upload.wikimedia.org/wikipedia/en/9/91/Ugly_Delicious.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","425":"https://upload.wikimedia.org/wikipedia/en/d/df/Somebody_feed_phil.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","426":"https://upload.wikimedia.org/wikipedia/en/a/a1/Logo_for_Anthony_Bourdain_Parts_Unknown.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","427":"https://upload.wikimedia.org/wikipedia/en/9/9c/Free_Solo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","860":"https://upload.wikimedia.org/wikipedia/en/e/e5/Grizzly_man_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","861":"https://upload.wikimedia.org/wikipedia/en/4/4f/Hoop_dreamsposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","862":"https://upload.wikimedia.org/wikipedia/en/7/71/Fog_of_war.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","863":"https://upload.wikimedia.org/wikipedia/en/3/37/Citizenfour_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","864":"https://upload.wikimedia.org/wikipedia/en/e/e7/Bowling_for_columbine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","865":"https://upload.wikimedia.org/wikipedia/en/4/4e/Fahrenheit_911_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","866":"https://upload.wikimedia.org/wikipedia/en/0/04/Sickoposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","867":"https://upload.wikimedia.org/wikipedia/en/2/27/Social_dilemma_xlg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","868":"https://upload.wikimedia.org/wikipedia/en/4/47/Jiro_sushi_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","869":"https://upload.wikimedia.org/wikipedia/en/5/54/Searching-for-sugar-man--poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","870":"https://upload.wikimedia.org/wikipedia/en/5/57/Exit-through-the-gift-shop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","871":"https://upload.wikimedia.org/wikipedia/en/e/eb/Capturing_the_Friedmans_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","872":"https://upload.wikimedia.org/wikipedia/en/8/83/Making_a_Murderer_titlecard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","873":"https://upload.wikimedia.org/wikipedia/en/a/a8/Wild_Wild_Country.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","874":"https://upload.wikimedia.org/wikipedia/en/1/14/Tiger_King%2C_Murder%2C_Mayhem_and_Madness_publicity_image.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","876":"https://upload.wikimedia.org/wikipedia/en/7/7b/Three_Identical_Strangers.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","877":"https://upload.wikimedia.org/wikipedia/en/5/5f/Touching_the_Void.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","878":"https://upload.wikimedia.org/wikipedia/en/0/08/The_Dawn_Wall_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","879":"https://upload.wikimedia.org/wikipedia/en/2/21/Cartel_Land_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","880":"https://upload.wikimedia.org/wikipedia/en/7/7a/City_of_Ghosts_%282017_film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","881":"https://upload.wikimedia.org/wikipedia/en/2/2d/Last_Men_in_Aleppo_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","882":"https://upload.wikimedia.org/wikipedia/en/e/eb/For_Sama_%282019%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","883":"https://upload.wikimedia.org/wikipedia/en/4/4b/Crip_Camp_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","884":"https://upload.wikimedia.org/wikipedia/en/3/31/I_Am_Not_Your_Negro.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","885":"https://upload.wikimedia.org/wikipedia/en/0/03/OJ_Made_in_America.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","886":"https://upload.wikimedia.org/wikipedia/en/c/ca/Sans_Soleil.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","887":"https://upload.wikimedia.org/wikipedia/commons/8/8d/Koyaanisqatsi_%281982_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","888":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Grey_Gardens_%281976_poster%29.jpg/960px-Grey_Gardens_%281976_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","889":"https://upload.wikimedia.org/wikipedia/en/0/0d/Paris-is-burning-movie-poster-md.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","890":"https://upload.wikimedia.org/wikipedia/en/7/77/The_Look_of_Silence_%282014_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","891":"https://upload.wikimedia.org/wikipedia/en/7/7d/Cameraperson_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","892":"https://upload.wikimedia.org/wikipedia/en/9/9c/Fire_of_Love_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","893":"https://upload.wikimedia.org/wikipedia/en/b/be/20_Days_in_Mariupol_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","894":"https://upload.wikimedia.org/wikipedia/en/8/8a/American_Factory_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","895":"https://upload.wikimedia.org/wikipedia/en/3/3f/Honeyland_%282019_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","896":"https://upload.wikimedia.org/wikipedia/en/d/db/Stories_We_Tell_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","897":"https://upload.wikimedia.org/wikipedia/en/0/0d/When_We_Were_Kings_DVD_Cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","898":"https://upload.wikimedia.org/wikipedia/en/d/d8/King_of_kong.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","899":"https://upload.wikimedia.org/wikipedia/en/e/e8/Anvil_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","900":"https://upload.wikimedia.org/wikipedia/en/7/76/Digposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","901":"https://upload.wikimedia.org/wikipedia/en/4/45/Some_kind_of_minster_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","902":"https://upload.wikimedia.org/wikipedia/en/f/ff/Bvsccover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","903":"https://upload.wikimedia.org/wikipedia/en/1/11/Ryuichi_Sakamoto_Coda_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","904":"https://upload.wikimedia.org/wikipedia/en/8/86/Montage_of_Heck_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","905":"https://upload.wikimedia.org/wikipedia/en/6/65/What_Happened%2C_Miss_Simone_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","906":"https://upload.wikimedia.org/wikipedia/en/9/91/TheBeatles-GetBackposter.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","907":"https://upload.wikimedia.org/wikipedia/en/a/a2/Summer_of_Soul_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","908":"https://upload.wikimedia.org/wikipedia/en/0/08/Twenty_Feet_From_Stardom_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","909":"https://upload.wikimedia.org/wikipedia/en/4/4e/Stop_making_sense_poster_original.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","910":"https://upload.wikimedia.org/wikipedia/en/5/5e/LastWaltzMoviePoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","911":"https://upload.wikimedia.org/wikipedia/en/3/35/WoodstockFilmPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","912":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Dont_Look_Back_-_Bob_Dylan_%281967_film_poster%29.jpg/960px-Dont_Look_Back_-_Bob_Dylan_%281967_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","913":"https://upload.wikimedia.org/wikipedia/en/3/36/Monterey_Pop_%281968_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","914":"https://upload.wikimedia.org/wikipedia/commons/f/f6/Man_with_a_movie_camera_1929_2.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","915":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Nanook_of_the_north.jpg/960px-Nanook_of_the_north.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","916":"https://upload.wikimedia.org/wikipedia/en/5/5f/Los_Angeles_Plays_Itself_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","917":"https://upload.wikimedia.org/wikipedia/en/1/12/The-emperors-naked-army-marches-on-film-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","918":"https://upload.wikimedia.org/wikipedia/en/b/b2/The_War_Game_FilmPoster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","919":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/F_for_Fake_%281973_poster%29.jpg/960px-F_for_Fake_%281973_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","920":"https://upload.wikimedia.org/wikipedia/commons/7/75/Gates_of_Heaven_%281978_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","20":"https://covers.openlibrary.org/b/id/15206099-L.jpg","22":"https://covers.openlibrary.org/b/id/14553265-L.jpg","23":"https://covers.openlibrary.org/b/id/13162186-L.jpg","24":"https://covers.openlibrary.org/b/id/15134852-L.jpg","554":"https://covers.openlibrary.org/b/id/10886020-L.jpg","555":"https://covers.openlibrary.org/b/id/15224051-L.jpg","556":"https://covers.openlibrary.org/b/id/15182511-L.jpg","558":"https://covers.openlibrary.org/b/id/15103837-L.jpg","559":"https://covers.openlibrary.org/b/id/13974849-L.jpg","560":"https://covers.openlibrary.org/b/id/12539684-L.jpg","561":"https://covers.openlibrary.org/b/id/8158622-L.jpg","562":"https://covers.openlibrary.org/b/id/14588722-L.jpg","563":"https://covers.openlibrary.org/b/id/15269114-L.jpg","564":"https://covers.openlibrary.org/b/id/9298432-L.jpg","565":"https://covers.openlibrary.org/b/id/5417276-L.jpg","566":"https://covers.openlibrary.org/b/id/15099528-L.jpg","567":"https://covers.openlibrary.org/b/id/15215334-L.jpg","568":"https://covers.openlibrary.org/b/id/15209918-L.jpg","569":"https://covers.openlibrary.org/b/id/12328887-L.jpg","570":"https://covers.openlibrary.org/b/id/12328443-L.jpg","571":"https://covers.openlibrary.org/b/id/10460272-L.jpg","572":"https://covers.openlibrary.org/b/id/4905244-L.jpg","573":"https://covers.openlibrary.org/b/id/1047306-L.jpg","574":"https://covers.openlibrary.org/b/id/14648660-L.jpg","576":"https://covers.openlibrary.org/b/id/14409008-L.jpg","578":"https://covers.openlibrary.org/b/id/13147120-L.jpg","579":"https://covers.openlibrary.org/b/id/14855586-L.jpg","580":"https://covers.openlibrary.org/b/id/15224613-L.jpg","581":"https://covers.openlibrary.org/b/id/421487-L.jpg","582":"https://covers.openlibrary.org/b/id/9802583-L.jpg","583":"https://covers.openlibrary.org/b/id/13788977-L.jpg","584":"https://covers.openlibrary.org/b/id/5416900-L.jpg","585":"https://covers.openlibrary.org/b/id/1052200-L.jpg","586":"https://covers.openlibrary.org/b/id/8070841-L.jpg","587":"https://covers.openlibrary.org/b/id/15215112-L.jpg","588":"https://covers.openlibrary.org/b/id/14410274-L.jpg","589":"https://covers.openlibrary.org/b/id/14060917-L.jpg","590":"https://covers.openlibrary.org/b/id/1048723-L.jpg","591":"https://covers.openlibrary.org/b/id/15156379-L.jpg","592":"https://covers.openlibrary.org/b/id/12133051-L.jpg","593":"https://covers.openlibrary.org/b/id/7905448-L.jpg","596":"https://covers.openlibrary.org/b/id/7901523-L.jpg","597":"https://covers.openlibrary.org/b/id/15632372-L.jpg","598":"https://covers.openlibrary.org/b/id/13622226-L.jpg","605":"https://covers.openlibrary.org/b/id/15119278-L.jpg","609":"https://covers.openlibrary.org/b/id/15770382-L.jpg","613":"https://covers.openlibrary.org/b/id/15365742-L.jpg","624":"https://covers.openlibrary.org/b/id/14813377-L.jpg","643":"https://covers.openlibrary.org/b/id/15266212-L.jpg","648":"https://covers.openlibrary.org/b/id/15248720-L.jpg","649":"https://covers.openlibrary.org/b/id/14657279-L.jpg","14":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/07/60/ba/0760ba0f-148c-b18f-d0ff-169ee96f3af5/634904078164.png/600x600bb.jpg","15":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b5/a6/91/b5a69171-5232-3d5b-9c15-8963802f83dd/15UMGIM15814.rgb.jpg/600x600bb.jpg","16":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2c/55/e1/2c55e13f-15d8-1c7c-1826-c5fa55deaa8f/886447217139.jpg/600x600bb.jpg","18":"https://is1-ssl.mzstatic.com/image/thumb/Music/7f/9f/d6/mzi.vtnaewef.jpg/600x600bb.jpg","25":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/9a/fb/87/9afb8760-0e05-2b3e-24a2-7e14cce74570/mza_14816055607064169808.jpg/600x600bb.jpg","26":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/2b/b2/4d/2bb24d28-f3bb-916f-6bf3-9e125ba5219b/mza_4476298389845914795.jpg/600x600bb.jpg","27":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/90/5b/62/905b6220-b426-6e2d-b97c-9f0a16ed31c4/mza_1372109499010593679.jpeg/600x600bb.jpg","429":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/aa/e0/ab/aae0ab6a-d906-a189-81bf-70b56aa43f7a/886445635843.jpg/600x600bb.jpg","430":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3e/17/ec/3e17ec6d-f980-c64f-19e0-a6fd8bbf0c10/886445635850.jpg/600x600bb.jpg","432":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/6f/79/8d/6f798d84-7475-8525-fc91-f7b51b2b5a9b/00602567725428.rgb.jpg/600x600bb.jpg","433":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f8/ff/c0/f8ffc056-55b4-2033-657d-32492d1eea25/827969239926.jpg/600x600bb.jpg","434":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/34/6e/4d/346e4d1c-c9ef-cf7f-96d9-aad97286febb/074643323529.jpg/600x600bb.jpg","435":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/76/36/2d/76362d74-cb7a-8ef9-104e-cde1d858e9a9/20UMGIM95279.rgb.jpg/600x600bb.jpg","436":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ff/c2/5f/ffc25f04-cb3b-b56e-dd28-8b77ae63e613/00602537070824.rgb.jpg/600x600bb.jpg","437":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d1/f4/bb/d1f4bbe5-bac3-2cdb-eebb-bb30b0fbde4e/19UMGIM40715.rgb.jpg/600x600bb.jpg","438":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/e5/24/aa/e524aacd-467b-66f3-8931-0fcd6750a4b9/08UMGIM07914.rgb.jpg/600x600bb.jpg","440":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9b/e1/63/9be1630c-486d-760c-76cf-04282174700a/074646577424.jpg/600x600bb.jpg","441":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4a/6c/db/4a6cdbee-444e-9416-93da-c448f5ad5ea1/696998655621.jpg/600x600bb.jpg","443":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/4f/e5/f5/4fe5f511-462e-e87b-0711-d4e42809fb17/dj.goshfswo.jpg/600x600bb.jpg","444":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/cb/85/94/cb85949f-5a43-58d5-c866-d9d0292354bd/06UMGIM01616.rgb.jpg/600x600bb.jpg","445":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/88/91/1b/88911b7b-a63f-4624-3fb1-2976b628c59a/603497886340.jpg/600x600bb.jpg","447":"https://is1-ssl.mzstatic.com/image/thumb/Music1/v4/9e/ce/30/9ece309d-9561-0dbd-6ac5-8de383283f43/886445222494.jpg/600x600bb.jpg","448":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/99/98/27/99982707-07ed-cf56-7bc7-bc18f7443574/13UAAIM08287.rgb.jpg/600x600bb.jpg","450":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d1/31/ee/d131eec4-614c-d661-b580-3dc32b8547e8/603497896622.jpg/600x600bb.jpg","454":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/e8/70/1ae870c3-b402-096b-c4c4-8022af5a2ed9/745099189662.jpg/600x600bb.jpg","455":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b6/df/31/b6df310e-6ba1-bac5-8929-68e48bf56033/825646642854.jpg/600x600bb.jpg","459":"https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/bd/8e/13/bd8e1358-b367-a689-cb84-cebd0b067dc4/634904078263.png/600x600bb.jpg","460":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/dd/50/c7/dd50c790-99ac-d3d0-5ab8-e3891fb8fd52/634904032463.png/600x600bb.jpg","461":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b7/f2/5d/b7f25d91-4320-47c8-146a-6f84d5bc7e78/cover.jpg/600x600bb.jpg","463":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a1/d0/8b/a1d08b04-058e-c82a-06b2-2b722ee50574/mzi.ufdnaayh.jpg/600x600bb.jpg","464":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/f7/34/fd/f734fd6c-aeca-8052-825c-706d1c665a8b/190296941856.jpg/600x600bb.jpg","466":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/32/d6/28/32d62861-0e24-2111-d3ed-3b54f23083d5/081227607265.jpg/600x600bb.jpg","468":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/da/46/8a/da468ae4-2956-89d5-de70-0fce8dcfd572/00731452408921.rgb.jpg/600x600bb.jpg","469":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5f/b3/e0/5fb3e08d-c2cd-3da4-6ad7-c5dc61803683/cover.jpg/600x600bb.jpg","470":"https://is1-ssl.mzstatic.com/image/thumb/Music/bc/20/6b/mzi.nhqretkn.jpg/600x600bb.jpg","471":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d5/7f/6e/d57f6e8e-068c-ef83-2a62-663e47d3f002/Syro_digital_packshot_RGB_1400.jpg/600x600bb.jpg","472":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a4/fe/b1/a4feb15b-126f-ce68-c6a0-a525005eb8e8/13UABIM29259.rgb.jpg/600x600bb.jpg","475":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2c/3e/c9/2c3ec991-0f6e-bec3-7eff-750f50c5b3a6/cover.jpg/600x600bb.jpg","476":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/00/17/f2/0017f24f-e580-b77a-71a8-1bc7b75881bf/603497822065.jpg/600x600bb.jpg","477":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a9/52/38/a95238ab-10f9-e407-4bc8-755148d32d65/886448874546.jpg/600x600bb.jpg","478":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0c/fe/a3/0cfea324-57c1-d530-5248-9bb591bbd7bf/074643574525.jpg/600x600bb.jpg","479":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/cf/3f/09/cf3f0994-980d-d8ed-088d-ae89af256b73/15UMGIM24224.rgb.jpg/600x600bb.jpg","480":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/9a/50/a1/9a50a1d8-01c2-2504-8d99-3f2fc7e5c2ff/12UMGIM52988.rgb.jpg/600x600bb.jpg","481":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ab/16/ef/ab16efe9-e7f1-66ec-021c-5592a23f0f9e/17UMGIM88793.rgb.jpg/600x600bb.jpg","482":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d1/74/da/d174dacf-5782-dfe2-19f7-ce037dcd0237/00602527584935.rgb.jpg/600x600bb.jpg","483":"https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/15/05/09/15050911-a2f1-9ebc-0d16-6e8faad1cf80/00602567924326.rgb.jpg/600x600bb.jpg","484":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/09/6b/55/096b55c4-ee8f-23bd-df8f-0ca0821f3028/886446727189.jpg/600x600bb.jpg","485":"https://is1-ssl.mzstatic.com/image/thumb/Music/6e/66/b8/mzi.pgsdlzar.jpg/600x600bb.jpg","486":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b9/eb/cc/b9ebccbc-5ba4-2cdb-5332-b065739abd9a/886444567619.jpg/600x600bb.jpg","488":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0e/48/dd/0e48dd9a-07c9-46de-a838-b4ddb4e508a7/886448814191.jpg/600x600bb.jpg","489":"https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/ea/ac/03/eaac03e5-8e9d-847e-d5b9-af7dee6a970b/00606949063221.rgb.jpg/600x600bb.jpg","667":"https://covers.openlibrary.org/b/id/14047885-L.jpg","674":"https://covers.openlibrary.org/b/id/13278754-L.jpg","675":"https://covers.openlibrary.org/b/id/7740257-L.jpg","676":"https://covers.openlibrary.org/b/id/8080452-L.jpg","683":"https://covers.openlibrary.org/b/id/13719077-L.jpg","684":"https://covers.openlibrary.org/b/id/14858191-L.jpg","685":"https://covers.openlibrary.org/b/id/15147880-L.jpg","686":"https://covers.openlibrary.org/b/id/13145673-L.jpg","687":"https://covers.openlibrary.org/b/id/13123316-L.jpg","689":"https://covers.openlibrary.org/b/id/14861243-L.jpg","691":"https://covers.openlibrary.org/b/id/12632643-L.jpg","692":"https://covers.openlibrary.org/b/id/14233253-L.jpg","693":"https://covers.openlibrary.org/b/id/5355634-L.jpg","694":"https://covers.openlibrary.org/b/id/13557701-L.jpg","695":"https://covers.openlibrary.org/b/id/5416224-L.jpg","696":"https://covers.openlibrary.org/b/id/9541140-L.jpg","697":"https://covers.openlibrary.org/b/id/15133153-L.jpg","698":"https://covers.openlibrary.org/b/id/14092100-L.jpg","699":"https://covers.openlibrary.org/b/id/12325041-L.jpg","700":"https://covers.openlibrary.org/b/id/13987466-L.jpg","701":"https://covers.openlibrary.org/b/id/10484267-L.jpg","702":"https://covers.openlibrary.org/b/id/13987438-L.jpg","703":"https://covers.openlibrary.org/b/id/13987436-L.jpg","704":"https://covers.openlibrary.org/b/id/14092098-L.jpg","705":"https://covers.openlibrary.org/b/id/7365989-L.jpg","706":"https://covers.openlibrary.org/b/id/14092103-L.jpg","707":"https://covers.openlibrary.org/b/id/8185464-L.jpg","708":"https://covers.openlibrary.org/b/id/8128892-L.jpg","709":"https://covers.openlibrary.org/b/id/14060816-L.jpg","710":"https://covers.openlibrary.org/b/id/13183045-L.jpg","711":"https://covers.openlibrary.org/b/id/13490995-L.jpg","712":"https://covers.openlibrary.org/b/id/15263779-L.jpg","714":"https://covers.openlibrary.org/b/id/8756738-L.jpg","715":"https://covers.openlibrary.org/b/id/1052480-L.jpg","716":"https://covers.openlibrary.org/b/id/14997402-L.jpg","717":"https://covers.openlibrary.org/b/id/2270959-L.jpg","718":"https://covers.openlibrary.org/b/id/1052475-L.jpg","719":"https://covers.openlibrary.org/b/id/3347342-L.jpg","720":"https://covers.openlibrary.org/b/id/7386202-L.jpg","722":"https://covers.openlibrary.org/b/id/15714080-L.jpg","727":"https://covers.openlibrary.org/b/id/15269221-L.jpg","729":"https://covers.openlibrary.org/b/id/6368401-L.jpg","731":"https://covers.openlibrary.org/b/id/15131592-L.jpg","734":"https://covers.openlibrary.org/b/id/12216503-L.jpg","767":"https://covers.openlibrary.org/b/id/15255912-L.jpg","768":"https://covers.openlibrary.org/b/id/15264924-L.jpg","769":"https://covers.openlibrary.org/b/id/5549184-L.jpg","774":"https://covers.openlibrary.org/b/id/15263540-L.jpg","775":"https://covers.openlibrary.org/b/id/9145219-L.jpg","777":"https://covers.openlibrary.org/b/id/7261456-L.jpg","778":"https://covers.openlibrary.org/b/id/13971425-L.jpg","780":"https://covers.openlibrary.org/b/id/7401914-L.jpg","781":"https://covers.openlibrary.org/b/id/14286487-L.jpg","786":"https://covers.openlibrary.org/b/id/8535724-L.jpg","789":"https://covers.openlibrary.org/b/id/14216844-L.jpg","790":"https://covers.openlibrary.org/b/id/12997459-L.jpg","791":"https://covers.openlibrary.org/b/id/15138954-L.jpg","792":"https://covers.openlibrary.org/b/id/8217731-L.jpg","794":"https://covers.openlibrary.org/b/id/8088582-L.jpg","795":"https://covers.openlibrary.org/b/id/7996566-L.jpg","801":"https://covers.openlibrary.org/b/id/14301233-L.jpg","806":"https://covers.openlibrary.org/b/id/13924113-L.jpg","809":"https://covers.openlibrary.org/b/id/13681596-L.jpg","815":"https://covers.openlibrary.org/b/id/4902078-L.jpg","817":"https://covers.openlibrary.org/b/id/1055654-L.jpg","822":"https://covers.openlibrary.org/b/id/8617094-L.jpg","823":"https://covers.openlibrary.org/b/id/14121828-L.jpg","824":"https://covers.openlibrary.org/b/id/8000372-L.jpg","825":"https://covers.openlibrary.org/b/id/15444524-L.jpg","829":"https://covers.openlibrary.org/b/id/8281903-L.jpg","831":"https://covers.openlibrary.org/b/id/7398110-L.jpg","836":"https://covers.openlibrary.org/b/id/7284090-L.jpg","838":"https://covers.openlibrary.org/b/id/3346217-L.jpg","843":"https://covers.openlibrary.org/b/id/15231892-L.jpg","845":"https://covers.openlibrary.org/b/id/6955494-L.jpg","846":"https://covers.openlibrary.org/b/id/15270376-L.jpg","847":"https://covers.openlibrary.org/b/id/13215791-L.jpg","848":"https://covers.openlibrary.org/b/id/13943534-L.jpg","852":"https://covers.openlibrary.org/b/id/4909427-L.jpg","853":"https://covers.openlibrary.org/b/id/15244080-L.jpg","854":"https://covers.openlibrary.org/b/id/7153007-L.jpg","855":"https://covers.openlibrary.org/b/id/13500389-L.jpg","856":"https://covers.openlibrary.org/b/id/5427510-L.jpg","857":"https://covers.openlibrary.org/b/id/14185384-L.jpg","858":"https://covers.openlibrary.org/b/id/14845062-L.jpg","859":"https://covers.openlibrary.org/b/id/13481420-L.jpg","491":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1c/0f/81/1c0f818a-e458-dd84-6f1b-ccbdf5fe14d6/825646291045.jpg/600x600bb.jpg","492":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ea/9f/1a/ea9f1ab0-4cac-c925-590d-14461f676912/886446576510.jpg/600x600bb.jpg","497":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ff/ea/28/ffea28a4-988a-f02e-7e1a-8566db3cab02/mzi.uoqucyoy.jpg/600x600bb.jpg","501":"https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/f4/96/b8/f496b8bd-ec9f-13e1-9413-a621136f78c7/cover.jpg/600x600bb.jpg","502":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b5/13/5d/b5135d6b-97e1-19cb-4234-5f711b77972e/098787077766.png/600x600bb.jpg","504":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0d/83/fd/0d83fd2e-1cb5-7965-b392-f91f80188290/508.jpg/600x600bb.jpg","505":"https://is1-ssl.mzstatic.com/image/thumb/Music/78/c6/06/mzi.wzxrrwjx.jpg/600x600bb.jpg","506":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6d/fc/5f/6dfc5f8a-0d71-2920-c79c-9484ab06a1d2/781484039020.png/600x600bb.jpg","508":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9d/0f/1c/9d0f1c2b-2fae-d8ac-3920-ce9ec5bc85b5/7982.jpg/600x600bb.jpg","509":"https://is1-ssl.mzstatic.com/image/thumb/Music/e5/04/f9/mzi.nzjojrwa.jpg/600x600bb.jpg","510":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f8/3f/5f/f83f5f67-f8d6-626a-ae9a-3f16c5b0af5d/0801061019532.png/600x600bb.jpg","511":"https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/a3/f1/79/a3f17926-28ca-c3a2-6487-77595e677376/5034202025450_cover.jpg/600x600bb.jpg","513":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d1/f9/26/d1f926e7-e996-7166-3744-0710a82177ac/017046664455.jpg/600x600bb.jpg","515":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e8/43/5f/e8435ffa-b6b9-b171-40ab-4ff3959ab661/886443919266.jpg/600x600bb.jpg","517":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/73/c6/ed/73c6edb3-924c-27f0-28f8-1470906d6780/cover.jpg/600x600bb.jpg","520":"https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/dd/21/98/dd2198d3-7d38-f3ee-4801-efecfd25b024/5060236630209_1.jpg/600x600bb.jpg","526":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/82/33/6e/82336ed3-3d1b-e920-b0a7-61775acd0f33/20UM1IM14847.rgb.jpg/600x600bb.jpg","531":"https://is1-ssl.mzstatic.com/image/thumb/Music/e8/ae/99/mzi.xhenrfvl.jpg/600x600bb.jpg","533":"https://is1-ssl.mzstatic.com/image/thumb/Music/v4/20/3e/72/203e720c-2373-e626-6d68-e64c49a74d55/825646307524.jpg/600x600bb.jpg","535":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/05/e3/65/05e365e6-c318-e16d-0a27-1d896ba231f2/mzi.hvktyhmz.jpg/600x600bb.jpg","536":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/23/e8/92/23e892a3-6194-2a6a-93aa-fa9010566824/mzi.aqelopve.jpg/600x600bb.jpg","537":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ca/06/19/ca061956-688a-56fc-845e-9df14c6fcf14/mzi.gpiharyr.jpg/600x600bb.jpg","538":"https://is1-ssl.mzstatic.com/image/thumb/Features124/v4/cb/90/06/cb90066e-90a8-f921-3f06-52a3087d4342/dj.swhhwots.jpg/600x600bb.jpg","541":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/20/02/1e/20021e77-06d1-b186-48ba-4b42eb3399d3/888880242693.jpg/600x600bb.jpg","542":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b6/4d/93/b64d9383-74b7-9b5f-1706-7d51437da544/196872891805.jpg/600x600bb.jpg","543":"https://is1-ssl.mzstatic.com/image/thumb/Music/65/db/19/mzi.kjbtdqda.jpg/600x600bb.jpg","544":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f9/35/0a/f9350af0-7438-b6a5-ad36-b61265ffb3e2/886446349664.jpg/600x600bb.jpg","549":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/86/72/30/86723032-da83-af74-0888-7cb7588130d6/0044003196520_Cover.jpg/600x600bb.jpg","551":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1a/37/d1/1a37d1b1-8508-54f2-f541-bf4e437dda76/19UMGIM05028.rgb.jpg/600x600bb.jpg","921":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/b7/73/47/b773474c-0534-4e80-480c-b00aa32f25d4/mza_3756570108403768713.png/600x600bb.jpg","922":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/85/df/53/85df5334-0fae-28a9-2bc4-b97b81061d0e/mza_10839245066228881011.jpg/600x600bb.jpg","923":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/3a/f8/4a/3af84a2d-8b4e-3e52-2910-2d98f2beb5db/mza_11754819811678253838.png/600x600bb.jpg","925":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/aa/82/91/aa82912f-23ee-6f6a-583c-a4e993164d0e/mza_12111158076643383507.jpg/600x600bb.jpg","926":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/94/ca/7d/94ca7dfa-3a90-ce42-a07a-ee2b5b95f875/mza_2396632216888233532.jpg/600x600bb.jpg","927":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts125/v4/ec/d6/60/ecd660d3-f7d4-b92f-4043-7671b3459b25/mza_16584089291257984575.jpg/600x600bb.jpg","929":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/32/14/4a/32144ad4-4b4a-ce1d-9a0b-1abe513c03cc/mza_3618524122768389816.jpg/600x600bb.jpg","930":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/44/dc/61/44dc6141-25e9-5bb3-e19e-a2337233d19e/mza_5506771870755587769.jpg/600x600bb.jpg","932":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/c6/02/8a/c6028ab7-bffd-db83-53e4-34a4ea9bef21/mza_16944101310108746053.jpg/600x600bb.jpg","933":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/b1/93/5f/b1935f9f-35be-9144-e813-626bd8dabfb4/mza_4132654708551836825.jpg/600x600bb.jpg","935":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/05/7b/35/057b3588-c74c-0334-d8ef-c6b8166d4afc/mza_12324100546486323942.jpg/600x600bb.jpg","936":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/d0/23/60/d02360bb-d259-0b5a-9a36-191fc0b9ada7/mza_16956768187482662583.jpeg/600x600bb.jpg","937":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts125/v4/1d/ef/68/1def6898-428a-b0bf-53dd-9f7568a444ca/mza_10353248682810255217.jpg/600x600bb.jpg","938":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/a3/ac/c9/a3acc935-4625-e391-829e-d794f97ac86b/mza_10741781644786362242.jpg/600x600bb.jpg","1238":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4a/cb/70/4acb70a7-1dab-7ec5-4e03-a69ffd7dd150/1200220429264.jpg/170x170bb.png","1239":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ed/06/c3/ed06c3f7-04d0-0ab9-68c0-17009f0cfd33/1200220625833.jpg/170x170bb.png","1240":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8c/d5/88/8cd58800-139e-0c7a-a35b-50b544996115/199806106099.jpg/170x170bb.png","1241":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b8/02/b1/b802b151-1958-db6a-1005-cc7d3aa72e10/5051083239110_cover.jpg/170x170bb.png","1242":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b2/93/e2/b293e200-7dcf-3c05-b455-ad96e1d0df44/0.jpg/170x170bb.png","1243":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/49/f2/5049f2c2-b292-63cc-547b-446db2cbb8d0/cover.jpg/170x170bb.png","1244":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/a2/fc/06a2fcf8-7f09-29b6-4c40-692f87414218/8436007089946.jpg/170x170bb.png","1245":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ac/a7/91/aca7911f-ef2e-876f-6a8b-2ab7882beed0/603497803057.jpg/170x170bb.png","1246":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b4/e4/11/b4e41135-a0e3-039b-fe6e-9dd8ecb788a2/cover.jpg/170x170bb.png","1247":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/60/ca/55/60ca5501-91e3-3cee-6495-4ce6ca9de97d/859752255431_cover.jpg/170x170bb.png","1248":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/14/a0/15/14a0159b-3a20-1781-08f5-7f3d2cbd392c/196874576571.jpg/170x170bb.png","1249":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/aa/9e/a6/aa9ea64a-bbf2-470e-b447-fa407b4645fa/66852.jpg/170x170bb.png","1250":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/36/32/a4/3632a4f9-9e30-6437-0a14-1aa81cfc0341/711641132417.jpg/170x170bb.png","1251":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cb/80/52/cb8052a8-7908-ceca-8c81-899af0442159/cover.jpg/170x170bb.png","1252":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/03/31/c4/0331c42c-8c7b-6322-f652-38a125b66f83/196875106548.jpg/170x170bb.png","1253":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9d/54/fd/9d54fd06-fc19-c30c-c9ec-3fcc20eab4a3/199806315972.jpg/170x170bb.png","1254":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/06/e4/45/06e445e7-9c2d-2a52-99b5-b6aa6a35a307/26UMGIM84718.rgb.jpg/170x170bb.png","1255":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2b/86/6f/2b866f52-ffcd-dcf6-1965-df937441ed90/26UM1IM51066.rgb.jpg/170x170bb.png","1256":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cf/de/af/cfdeaffc-3c35-21ef-0c00-a040820547dc/1200220518371.jpg/170x170bb.png","1257":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/75/69/80/7569800f-390b-a9b2-3e9c-46628a27ef66/196874753422.jpg/170x170bb.png","1258":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/61/30/d2/6130d2bb-6b57-f9aa-ed34-32aa127a5c03/26UMGIM85659.rgb.jpg/170x170bb.png","1259":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/16/cf/71/16cf71b7-bda7-9916-3d11-3b60539ace2c/26BMR0008042.rgb.jpg/170x170bb.png","1260":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/21/ab/d5/21abd58e-dbaf-f6dd-c879-58c5d080eba4/26UMGIM67445.rgb.jpg/170x170bb.png","1261":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0d/35/0c/0d350c92-c782-ccea-a050-f5eba1201497/196874975190.jpg/170x170bb.png","1262":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/19/0e/37/190e3722-515d-51de-33bd-b29c019e79fb/25BMR0007030.rgb.jpg/170x170bb.png","1263":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/40/40/53/404053dc-586e-f51c-8de9-446eef5af471/191400085077.png/170x170bb.png","1264":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0f/25/6e/0f256e40-4379-a2b7-7c0e-c5a0b410b5b9/790569892689_Cover.jpg/170x170bb.png","1265":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/03/cd/c3/03cdc346-18dc-0d6c-b82f-80b51db287dc/196873448206.jpg/170x170bb.png","1266":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/66/49/b3/6649b3f0-5a2b-7d9a-a5f1-9c750fd727d2/0.jpg/170x170bb.png","1267":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/87/59/13/87591328-7355-a024-e933-c7fc54a6e5ea/198704217982_Cover.jpg/170x170bb.png","1268":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/15/98/af/1598afa2-0e2e-6db4-b0c5-692b3076775b/25UM1IM54133.rgb.jpg/170x170bb.png","1269":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3e/87/fd/3e87fd05-39d0-9c39-c45b-b074aaf39e8d/artwork.jpg/170x170bb.png","1270":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b5/64/30/b56430c1-aafb-4af5-0f29-f278c02d2093/093624826903.jpg/170x170bb.png","1271":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e3/e1/88/e3e188af-c565-7834-46d3-cfc363028d45/196871277877.jpg/170x170bb.png","1272":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/11/07/c611078e-8208-7b52-5c4d-6f69ade6120e/5021732495358.jpg/170x170bb.png","1273":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/40/e3/d2/40e3d2bd-9780-3ee0-d891-b38a554cc414/196872404715.jpg/170x170bb.png","1274":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/73/a7/46/73a7463a-28ae-21e1-8127-152358bfdcf3/artwork.jpg/170x170bb.png","1275":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7b/6e/ec/7b6eec8e-455c-f8c8-66e0-be6a7e87b1ed/8114.jpg/170x170bb.png","1276":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/98/1d/98/981d98ba-1021-f14c-9827-92fe6b1804b5/24UM1IM13259.rgb.jpg/170x170bb.png","1277":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/56/e5/bf/56e5bfea-2071-1224-1c62-f6119195a949/8718521173821.jpg/600x600bb.jpg","1278":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/30/76/5b/30765b5c-b36e-a691-f1b5-d4905ff60a1d/711641421986.jpg/600x600bb.jpg","1279":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e0/f6/ff/e0f6ff90-b0f0-7ac4-731b-a6dead6c8fa8/823375587026_Cover.jpg/600x600bb.jpg","1280":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6c/9b/2a/6c9b2ad9-6e39-1c5d-486a-85de0a7f3f19/5026854667492.jpg/600x600bb.jpg","1281":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/37/4b/5e/374b5ea5-0724-d1a6-40d6-fe5d9bc22415/823375616436_Cover.jpg/600x600bb.jpg","1282":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/4a/fa/344afa46-8c26-2f42-194a-494551274636/196874043998.jpg/600x600bb.jpg","1283":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/82/60/e1/8260e11c-2ffe-36b4-1863-55f3b56f8245/1200220579792.jpg/600x600bb.jpg","1284":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7d/c1/f0/7dc1f09c-743e-35a6-2e13-0a3f10031812/820233913997.jpg/600x600bb.jpg","1285":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9e/fa/6f/9efa6fe0-5ce8-3f55-7ed6-24cda7d77505/196874447369.jpg/600x600bb.jpg","1286":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/47/fb/28/47fb2885-dd76-7b66-c824-c817dbe3519c/885288502831.jpg/600x600bb.jpg","1287":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/40/d7/df/40d7df14-88c5-33ef-a811-c81688847c76/26UMGIM55815.rgb.jpg/600x600bb.jpg","1288":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1c/e1/54/1ce15490-ae85-f12a-ee1a-6aee7a7509e7/5026854394671.jpg/600x600bb.jpg","1289":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4e/42/5f/4e425fb1-e745-7b7b-416d-e4363a1efe55/1200220394845.jpg/600x600bb.jpg","1290":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/30/34/fd/3034fdc1-6239-b507-a8b4-3107e461b93a/054391220356.jpg/600x600bb.jpg","1291":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/30/c6/85/30c68535-635c-ee80-c4af-abb0a5e02933/823375500766_Cover.jpg/600x600bb.jpg","1292":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cd/b1/99/cdb1990f-5bc2-dec4-45e4-a5df4c6c6525/823375258513_Cover.jpg/600x600bb.jpg","1293":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/46/27/16/4627163c-d28c-6961-8230-2ca846ae4d54/196874131381.jpg/600x600bb.jpg","1294":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ec/59/55/ec5955ee-a8fc-6bb8-290c-7c01d6407dc5/196874926017.jpg/600x600bb.jpg","1295":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/93/95/7b/93957b46-dd15-ff88-7e6c-e031d14aa473/196874912362.jpg/600x600bb.jpg","1296":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/6e/6e/f56e6e96-5d26-1d62-1d23-9724d0da89c2/196874708804.jpg/600x600bb.jpg","1297":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/11/00/ac/1100ac88-b0d3-28e6-a0a9-c3dd54a04812/196875058847.jpg/600x600bb.jpg","1298":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ce/e8/cb/cee8cbfb-f55b-f7f3-4bb8-21946c3186ab/26UMGIM33312.rgb.jpg/600x600bb.jpg","1299":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/31/da/58/31da5846-d04e-2ea0-3583-0a03d8a0352a/196873834900.jpg/600x600bb.jpg","1300":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/35/22/6d/35226d91-ed4e-64e5-10cd-3cf19fcacaf6/196874097182.jpg/600x600bb.jpg","1301":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/aa/18/b3/aa18b362-59f7-27cc-914e-29ecaee7458a/26UMGIM51400.rgb.jpg/600x600bb.jpg","1302":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a6/ba/c0/a6bac068-c3d4-d8e5-10de-f31aacf66f63/26UM1IM33682.rgb.jpg/600x600bb.jpg","1303":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c5/21/6b/c5216b8a-4d0a-24ce-9618-675d4235d251/26UM1IM53128.rgb.jpg/600x600bb.jpg","1304":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6a/2b/32/6a2b32b8-e8c9-a8a4-be4d-fdfec8de8c17/196874547014.jpg/600x600bb.jpg","1305":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ab/1c/b7/ab1cb781-75fd-ed21-37e3-8257461fed60/196874535080.jpg/600x600bb.jpg","1306":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/76/63/20/766320e2-0d27-9ca6-2049-a83f36d5a322/196874303337.jpg/600x600bb.jpg","1307":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0f/68/ba/0f68ba2b-f12c-4a5b-fa4f-b9c378be26a4/825204598296.jpg/600x600bb.jpg","1308":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/5a/32/335a32a0-ddd6-328e-83a3-1aad860c50ee/5034644800189.jpg/600x600bb.jpg","1309":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f2/12/6c/f2126c3a-e053-b33e-41d0-0bf6c1dade61/5026854283050.jpg/600x600bb.jpg","1310":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/80/95/e18095c1-5d43-e939-5948-1aed0be65138/5034644539706.jpg/600x600bb.jpg","1311":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cc/70/f5/cc70f512-daa9-2e42-479d-3520987452f5/5034644841458.jpg/600x600bb.jpg","1312":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b5/a1/a0/b5a1a033-44a6-0132-3a6d-eb1d43ec8b52/5034644949567.jpg/600x600bb.jpg","1313":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f0/19/cc/f019ccbb-2822-14fc-f31b-8e8677d66b18/5026854171548.jpg/600x600bb.jpg","1314":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5c/b3/22/5cb322ca-297a-f7b7-b963-9561e96dabba/5034644510231.jpg/600x600bb.jpg","1315":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f0/f6/e3/f0f6e314-dbc9-ddca-cdfa-c9aff83222bd/199350493447.jpg/600x600bb.jpg","1316":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a5/66/83/a566831c-a01f-05df-7a28-f08b6f7e23ef/199066742402.jpg/600x600bb.jpg","1317":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bc/3a/46/bc3a462b-bc56-070e-8810-56de754d6204/199066340271.jpg/600x600bb.jpg","1318":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f5/b8/0c/f5b80ca1-3c54-cedd-cc22-5fdb7e0bc95e/5026854260457.jpg/600x600bb.jpg","1319":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e9/38/b6/e938b664-3629-db88-23b4-f08bc6afefe7/5026854218458.jpg/600x600bb.jpg","1320":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/75/40/78/75407889-4e95-57a1-6a1e-37ded4e6e33f/5034644981604.jpg/600x600bb.jpg","1321":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/93/82/8c/93828c2d-6614-95fc-327d-dceeda11a55c/5021732965769.jpg/600x600bb.jpg","1322":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b2/8b/4a/b28b4a08-5785-da73-1cd6-9a641300d1d7/5034644532189.jpg/600x600bb.jpg","1323":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/21/2d/15/212d1559-466c-da53-4a8c-5cd6d672c348/196873651576.jpg/600x600bb.jpg","1324":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c2/78/67/c278679f-ec76-de09-6492-1c2407e8d648/199538559583.jpg/600x600bb.jpg","1325":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/67/9d/fd/679dfda5-ae33-4e48-72f6-42974c854b01/195081563084.jpg/600x600bb.jpg","1326":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e5/29/c5/e529c5f7-190c-fd87-be61-731b416ca4ef/199350683725.jpg/600x600bb.jpg","1327":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/3d/5d/783d5d93-82af-d9c9-6f5b-eb51a334b2d0/30ea88eb-330d-4215-b8d2-49ef8568dbbf.jpg/600x600bb.jpg","1328":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7d/f6/42/7df642d9-d20f-a0cc-e14c-9ec25182be85/25UMGIM00110.rgb.jpg/600x600bb.jpg","1329":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/52/ec/cf/52eccf6d-f3bb-86bb-a23f-df39452538b1/25UMGIM00986.rgb.jpg/600x600bb.jpg","1330":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7a/a2/ca/7aa2cacc-c7ed-ce91-82e9-78afd7f637ef/25UMGIM74097.rgb.jpg/600x600bb.jpg","1331":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cc/0f/78/cc0f787c-3a40-1a86-1869-9e8d65e9bd04/5034644541174.jpg/600x600bb.jpg","1332":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c3/d6/36/c3d6360b-84ad-e55b-3de4-7d859ad656d9/5021732967183.jpg/600x600bb.jpg","1333":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/22/63/2f/22632f78-393c-7baf-c9be-fba5f62cbd8f/5026854165592.jpg/600x600bb.jpg","1334":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/7d/5e/337d5ed0-c406-ab4c-fead-ec5cbb79c6fc/5026854274232.jpg/600x600bb.jpg","1335":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5a/6e/90/5a6e9045-efa1-9947-9bd3-d1bc0d87b933/5026854139463.jpg/600x600bb.jpg","1336":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/89/99/73/89997350-ea80-d649-68e8-bbb68ba90a40/5034644675237.jpg/600x600bb.jpg","1337":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8c/31/6e/8c316e8f-6434-a13f-cd90-15e6f5a299e2/5026854139814.jpg/600x600bb.jpg","1338":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/60/d4/4f/60d44f80-8bba-de18-5374-18c7af2a56f6/093624825753.jpg/600x600bb.jpg","1339":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1e/b1/ed/1eb1edab-1f6e-100c-dbfc-de32b3599c55/054391237019.jpg/600x600bb.jpg","1340":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/82/a9/da/82a9dae7-cfd8-ab23-3371-8887c1e46022/054391237026.jpg/600x600bb.jpg","1341":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b8/18/7c/b8187c60-749c-070f-bdcd-9d964d0f3cef/198704893353_Cover.jpg/600x600bb.jpg","1342":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/e5/d4/50e5d4ab-9db1-5613-5539-b01689ed7b12/198704547157_Cover.jpg/600x600bb.jpg","1343":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/85/65/5d/85655dfe-cbc7-e229-bf4f-d45d6b34eb4f/198704749063_Cover.jpg/600x600bb.jpg","1344":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/80/42/03/8042036c-b59f-5754-ed14-ef8769a95bca/198704459771_Cover.jpg/600x600bb.jpg","1345":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d8/41/63/d8416352-7ccf-e849-86a5-36fa6061114a/5021732772206.jpg/600x600bb.jpg","1346":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0d/52/60/0d526001-d4cf-7cde-ca32-3a8073e09823/196874324868.jpg/600x600bb.jpg","1347":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6d/01/c6/6d01c619-7970-f2ad-fe77-54f9d88f0950/196872681116.jpg/600x600bb.jpg","1348":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8d/b9/ed/8db9edf4-2799-e601-7a29-2939c4b03fae/196873597218.jpg/600x600bb.jpg","1349":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/28/02/8d/28028df3-2a44-5f23-896b-d0a604ca6228/196872811216.jpg/600x600bb.jpg","1350":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/24/80/e0/2480e0ff-d060-a73a-0e12-fb73f5aae5e2/196872884333.jpg/600x600bb.jpg","1351":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/0b/1b/970b1b30-13cb-df50-ec97-9aa25bbd6db5/196873940762.jpg/600x600bb.jpg","1352":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/b7/81/92b781b4-87d2-9805-9e3f-2663e550e646/25UMGIM09333.rgb.jpg/600x600bb.jpg","1353":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/17/eb/17/17eb17b9-3254-fa9c-a790-9a5ebf53ffe8/25UMGIM79329.rgb.jpg/600x600bb.jpg","1354":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/66/8d/59/668d59c5-b80e-5924-5134-b33c38b2bd12/25UMGIM46291.rgb.jpg/600x600bb.jpg","1355":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a6/f1/b1/a6f1b11a-e560-5a21-ba1a-e798f08d8adf/25UMGIM46291.rgb.jpg/600x600bb.jpg","1356":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ac/fe/4b/acfe4beb-f924-b500-309c-320ace46ab19/5021732990341.jpg/600x600bb.jpg","1357":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d3/3d/15/d33d15a1-7e38-102d-3470-62dd9d6f7409/199350335327.jpg/600x600bb.jpg","1358":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a7/d9/27/a7d92717-5a0e-4801-40c8-a58e3112da97/25UMGIM88015.rgb.jpg/600x600bb.jpg","1359":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/28/ed/71/28ed71fd-5a19-11d7-cc26-cf3ef293ed96/25UMGIM04009.rgb.jpg/600x600bb.jpg","1360":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2e/f3/f8/2ef3f8ec-2155-dbcb-2b88-4b45239a9947/25UMGIM74995.rgb.jpg/600x600bb.jpg","1361":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1d/02/d6/1d02d6c8-4b67-d36d-539f-9a15cf1ce573/197338058282.jpg/600x600bb.jpg","1362":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e2/89/0c/e2890ca0-b1b9-f92f-0c52-4cccb06536a0/24UMGIM41783.rgb.jpg/600x600bb.jpg","1363":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/f4/85/97f4853c-6cf4-67b5-e150-d1c4d4fd0b10/198391632921.jpg/600x600bb.jpg","1364":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4e/81/b4/4e81b492-6ca8-6b7f-21b9-3b17b17b87d9/23UM1IM63224.rgb.jpg/600x600bb.jpg","1365":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f2/3e/c3/f23ec3cf-4409-9ec4-5a5a-8a5e50b9c270/197338023730.jpg/600x600bb.jpg","1366":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3a/84/ed/3a84ed57-5fc6-3525-147e-885f4505f80e/196872239072.jpg/600x600bb.jpg","1367":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3c/b3/7e/3cb37eb9-46fe-480e-1924-ec554db304ee/198391787782.jpg/600x600bb.jpg","1368":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b6/a1/e5/b6a1e536-cbed-e31f-0d58-2fcda978655b/197190860009.jpg/600x600bb.jpg","1369":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/22/ce/90/22ce907b-9a8d-1562-1a38-7e6d07944c66/197338037515.jpg/600x600bb.jpg","1370":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/30/1e/04/301e04b1-dfe1-9963-4e4d-43de227a0588/085365691445.jpg/600x600bb.jpg","1371":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/51/85/d4/5185d4d2-fa0b-11a0-0605-1c73c5e06e51/196871990172.jpg/600x600bb.jpg","1372":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f0/f0/dc/f0f0dc73-4354-4e87-6fe3-e5ae1e4fbb54/196872385038.jpg/600x600bb.jpg","1373":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f1/ef/be/f1efbea1-b9ba-36d8-6608-6c04a6405880/198846997872.jpg/600x600bb.jpg","1374":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a7/55/69/a7556920-7ec7-4cc6-7c8d-d86ad6377b14/198391808814.jpg/600x600bb.jpg","1375":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/48/54/d1/4854d120-0dc1-028f-01a8-f9504f05b83d/24UMGIM59816.rgb.jpg/600x600bb.jpg","1376":"https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/a2/42/55/a2425596-32bd-4068-e368-2c6591501166/24UMGIM12946.rgb.jpg/600x600bb.jpg","1377":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7a/3d/4a/7a3d4ac9-9ea4-c000-864f-d50687d04925/198704151286_Cover.jpg/600x600bb.jpg","1378":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e6/42/ac/e642ac57-02fa-f3b9-c623-78c5ac230b3c/054391258762.jpg/600x600bb.jpg","1379":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/03/92/a7/0392a738-9c23-4d9b-ce73-60a514fb5b08/054391249197.jpg/600x600bb.jpg","1380":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/60/57/88/605788f9-2619-1b36-6de6-01ec116ac0e5/198704193347_Cover.jpg/600x600bb.jpg","1381":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6e/e8/4b/6ee84be9-3f9f-8abf-8df4-5298f4aa8d47/196922919428_Cover.jpg/600x600bb.jpg","1382":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8c/44/79/8c447913-eac6-58f5-56db-38ee9ce351d9/198704050350_Cover.jpg/600x600bb.jpg","1383":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/99/b9/cf/99b9cf31-ba0c-e3ae-35c4-16a65cdc3bb6/196922955969_Cover.jpg/600x600bb.jpg","1384":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b9/bf/d7/b9bfd7a8-6e02-efc9-5e67-75ff0e548195/196872485714.jpg/600x600bb.jpg","1385":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/06/00/8b/06008b2f-92db-cfa4-9b68-004dd2c2ed67/196871958844.jpg/600x600bb.jpg","1386":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/96/12/20/961220c4-babd-3744-a1d8-b3aef340939f/5021732279354.jpg/600x600bb.jpg","1387":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/13/41/87/134187c8-5147-c194-aad9-9675de2bc375/196872264081.jpg/600x600bb.jpg","1388":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d8/e4/a3/d8e4a305-2feb-7713-2382-fc31bf3edecb/196871837422.jpg/600x600bb.jpg","1389":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b7/2f/89/b72f8979-2342-f3f5-2ac1-684e30671536/196871674485.jpg/600x600bb.jpg","1390":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d3/c5/00/d3c500a9-91a3-93a4-0568-1db84bbfece7/5021732580573.jpg/600x600bb.jpg","1391":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cf/ca/fd/cfcafd0d-58db-b138-f3a5-345211e78fcf/198704003110_Cover.jpg/600x600bb.jpg","1392":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d6/fc/6d/d6fc6d02-c002-319e-e8b4-468dddfc7d3f/5021732378538.jpg/600x600bb.jpg","1393":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c1/2c/7c/c12c7cc4-e418-2184-2366-79be69cf8af5/5021732424730.jpg/600x600bb.jpg","1394":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/72/0a/1e/720a1e62-d4a0-c3d1-1787-40cd50d0f979/5021732505316.jpg/600x600bb.jpg","1395":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/59/bf/db/59bfdbb3-ad05-a46b-7e29-015bb956bfca/24UM1IM05351.rgb.jpg/600x600bb.jpg","1396":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/84/b6/81/84b6813f-bbbd-d11e-230a-88e8ca20226b/24UMGIM14029.rgb.jpg/600x600bb.jpg","1397":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3a/5e/86/3a5e8634-69b8-509d-f715-8e68b8d3438b/23UMGIM27089.rgb.jpg/600x600bb.jpg","1398":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a8/36/a9/a836a951-67d6-1011-d28c-9eb57a846eca/197338068755.jpg/600x600bb.jpg","1399":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f7/7f/fe/f77ffe85-20c4-ced3-f077-a630a36354e4/5034644190723.jpg/600x600bb.jpg","1400":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b3/98/12/b39812e0-febd-da0a-e716-2b0278b198b4/085365672284.jpg/600x600bb.jpg","1401":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/05/d2/e9/05d2e928-3174-c72f-c7aa-a9ec44f44ae9/5034644098968.jpg/600x600bb.jpg","1402":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8c/9f/2c/8c9f2c63-e790-6ce6-08b3-181e41db157d/24UMGIM30857.rgb.jpg/600x600bb.jpg","1403":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ab/89/ac/ab89ac13-33a4-d289-d4af-cfc0d9c7cf15/196872397130.jpg/600x600bb.jpg","1404":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/60/5c/6d/605c6d0c-259a-4417-26eb-90c5cd383061/196871953306.jpg/600x600bb.jpg","1405":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/68/4f/9c/684f9cd1-6d25-cfd0-656a-57660bd5e3b6/196872485233.jpg/600x600bb.jpg","1406":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/42/dd/bb/42ddbb2d-ff39-cf04-7667-2872e77a6ca7/197338933862.jpg/600x600bb.jpg","1407":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8a/d9/3e/8ad93ec4-5d61-9759-c92d-d9571b86224c/197338610251.jpg/600x600bb.jpg","1408":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/09/44/25/09442576-6a31-ac4e-3948-e1848e77787b/197338368459.jpg/600x600bb.jpg","1409":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/39/38/40/3938400c-9730-2dda-d365-7774b89b7061/197189470660.jpg/600x600bb.jpg","1410":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5f/e7/87/5fe78798-ab6d-dc96-c234-a8f7fc22768d/197190182118.jpg/600x600bb.jpg","1411":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9d/89/90/9d899005-23df-b30e-88a2-1e88e2552d1e/197187952922.jpg/600x600bb.jpg","1412":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/53/ed/1c/53ed1c43-7d9d-9919-6285-034a388d5779/197188554651.jpg/600x600bb.jpg","1413":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/56/ba/bf/56babfbf-c8b7-29d9-fae5-40c116ece2c2/196871144995.jpg/600x600bb.jpg","1414":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7c/d0/20/7cd020da-a9c9-5007-ab31-bb6ff6ffc861/196922556647.jpg/600x600bb.jpg","1415":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4d/96/d1/4d96d124-89bc-4033-ee50-8b009d1cb8f5/197338625224.jpg/600x600bb.jpg","1416":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dc/1b/b2/dc1bb2a5-882c-ce73-fe91-750a19f29427/197338895238.jpg/600x600bb.jpg","1417":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/33/78/cb/3378cb7a-43ac-62a8-48d5-accb7dfb7780/197338246894.jpg/600x600bb.jpg","1418":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f7/6b/01/f76b0128-05fd-74a1-d047-ae54c458020e/197338237359.jpg/600x600bb.jpg","1419":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/62/d7/5b/62d75b9b-5725-1d1a-4679-de58f26a6763/196589760746.jpg/600x600bb.jpg","1420":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/90/3c/10/903c10f4-48b3-b8d5-2baf-ebbc3a2f717d/196871459280.jpg/600x600bb.jpg","1421":"https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/29/3e/18/293e18e2-1085-f128-bfaa-1a90d471ae83/196589779090.jpg/600x600bb.jpg","1422":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/48/d6/8c/48d68cd3-2e7e-93a1-fd44-ec9bb2ff93d3/197338478752.jpg/600x600bb.jpg","1423":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/38/e0/74/38e07415-2cef-e098-1bb4-0ca97d0b086c/23UMGIM90813.rgb.jpg/600x600bb.jpg","1424":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c0/ce/2f/c0ce2f01-b797-3d92-1713-f8bf0c9c6a6d/197188246730.jpg/600x600bb.jpg","1425":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/dd/83/13/dd831362-724b-2ef2-ed7a-1ce76545332c/23UM1IM61690.rgb.jpg/600x600bb.jpg","1426":"https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/de/db/d7/dedbd7c1-23ab-a83d-1b89-79fc18ed095e/196589803290.jpg/600x600bb.jpg","1427":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c2/10/d1/c210d14e-ced9-f1a9-aa51-9bf5eba000d4/23UMGIM07652.rgb.jpg/600x600bb.jpg","1428":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d8/c1/48/d8c1486d-1d5d-a935-2149-984e53dc06ae/5054197837166.jpg/600x600bb.jpg","1429":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b6/db/02/b6db0224-d81a-07e4-e2aa-67fadb928ead/5054197685910.jpg/600x600bb.jpg","1430":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b7/e0/d6/b7e0d6a1-fd82-db42-1abf-c03f41e75ff8/5054197521911.jpg/600x600bb.jpg","1431":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/9f/8f/2e/9f8f2e75-6fe2-2b03-a256-b6b0a0f4a25d/5054197596766.jpg/600x600bb.jpg","1432":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/7b/f5/f5/7bf5f59f-5412-fca0-7c5f-ba2d90180004/197338228104.jpg/600x600bb.jpg","1433":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/aa/e5/29/aae52923-6386-a98b-eb89-cd94314bd6a8/197189352065.jpg/600x600bb.jpg","1434":"https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/2f/66/dd/2f66ddee-e9cd-64b1-c496-4047beee9ecf/artwork.jpg/600x600bb.jpg","1435":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/06/22/e9/0622e916-ce72-2cc6-928c-7d490bb450a3/196922504464_Cover.jpg/600x600bb.jpg","1436":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8f/18/ac/8f18ac74-8f43-10f6-a8f6-d16d281bd9ab/196589732040.jpg/600x600bb.jpg","1437":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/23/57/e4/2357e452-01e2-2639-2f4c-491c9910f7bc/23UM1IM33098.rgb.jpg/600x600bb.jpg","1438":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/ed/c0/6f/edc06f2e-3837-d5ab-6f6c-b52287b54840/196871500142.jpg/600x600bb.jpg","1439":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7f/88/34/7f8834f4-76eb-1d84-8fb1-deb946cdbb2d/5054197877322.jpg/600x600bb.jpg","1440":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/94/b1/52/94b1520e-6ecc-719e-0463-c9e4895073b2/23UM1IM43483.rgb.jpg/600x600bb.jpg","1441":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f6/b6/01/f6b601e8-7171-815e-9f29-3d6a9c6d3a94/23UMGIM04461.rgb.jpg/600x600bb.jpg","1442":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/0b/48/bb/0b48bb7a-8456-db00-7ff5-deeef86d9333/23UM1IM16863.rgb.jpg/600x600bb.jpg","1443":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c6/aa/e7/c6aae7f3-1f68-5802-0d3f-d4ad2340d54a/23UMGIM27089.rgb.jpg/600x600bb.jpg","1444":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c2/9d/b0/c29db037-2d7d-1d98-62da-e9e1eed2385f/23UMGIM24007.rgb.jpg/600x600bb.jpg","1445":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6e/68/a2/6e68a27e-9d17-b762-d6d0-b99c93fabcb5/197188633592.jpg/600x600bb.jpg","1446":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/72/e5/56/72e5569c-3785-9341-108b-2b9d18eb48c1/197338904077.jpg/600x600bb.jpg","1447":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/40/f8/17/40f81790-9fad-56fa-14fe-4895515cc761/197338708415.jpg/600x600bb.jpg","1448":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/32/13/06/321306e5-fcf5-1cbb-1c89-7037a22c3262/197338895214.jpg/600x600bb.jpg","1449":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2a/a8/0d/2aa80dd1-0a1c-2158-d95c-b38782c73316/197338176573.jpg/600x600bb.jpg","1450":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a6/6d/d2/a66dd220-7542-661a-a946-271f1c6ce6b8/196589818317.jpg/600x600bb.jpg","1451":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/81/b1/e8/81b1e849-6530-ce5e-72d4-857d53f6fcde/196871224635.jpg/600x600bb.jpg","1452":"https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/da/72/10/da72101d-1552-5c15-e3ab-b844f14376c0/196589817631.jpg/600x600bb.jpg","1453":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1c/72/a3/1c72a35d-ddcb-220d-4ca7-4e764f6d9fda/823375601739_Cover.jpg/600x600bb.jpg","1454":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/23/d4/64/23d4642a-b0ad-54c0-7787-c10221989781/26UM1IM59696.rgb.jpg/600x600bb.jpg","1455":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f1/7f/05/f17f0560-e5b3-8ef7-d2c6-4a00d6ea94de/26UM1IM55786.rgb.jpg/600x600bb.jpg","1456":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cc/bf/6e/ccbf6ea0-00c9-462c-c091-81c844a6f9aa/711641152781.jpg/600x600bb.jpg","1457":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ca/31/d3/ca31d35f-0410-5d0b-2bf8-5ffb92d261c4/1200220489558.jpg/600x600bb.jpg","1458":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/51/30/88/51308852-2879-70b1-6028-a5a589a692c9/196874698495.jpg/600x600bb.jpg","1459":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/61/49/8d/61498ded-f0dc-227d-cd1d-2051b5d9f195/196874328590.jpg/600x600bb.jpg","1460":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5e/f5/03/5ef503f3-903e-7fe0-20e1-d6be962e28c0/196875057338.jpg/600x600bb.jpg","1461":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/31/c6/9231c6ea-d822-7b2e-d894-f4af474d97c1/196874816622.jpg/600x600bb.jpg","1462":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/df/bc/cc/dfbccc34-5b9f-db4b-30df-e5df524c97d2/196874616949.jpg/600x600bb.jpg","1463":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/15/48/eb/1548eb40-689d-e8b9-c15f-07e96286ccfc/196874823736.jpg/600x600bb.jpg","1464":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5d/8d/ac/5d8dac18-ff61-feed-320c-b538f94e95cb/196874719695.jpg/600x600bb.jpg","1465":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/10/59/cc/1059cc09-1c79-d937-6bf0-4eb5993d312e/823375258889_Cover.jpg/600x600bb.jpg","1466":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/38/4c/f4/384cf4a2-a094-d4d0-0459-97c515d71404/196874590164.jpg/600x600bb.jpg","1467":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/36/50/b8/3650b8f0-73ea-70a1-7d2c-a6f8226870d5/711641405917.jpg/600x600bb.jpg","1468":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e1/8c/c1/e18cc103-fa8d-556f-f883-c03d606c44be/711641489658.jpg/600x600bb.jpg","1469":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ff/01/31/ff013190-3956-b78b-2387-4c08ff846c57/ticket.bjhwaepu.jpg/600x600bb.jpg","1470":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/96/6f/7a/966f7a1d-6b28-458c-6920-452fbd63f569/5026854385297.jpg/600x600bb.jpg","1471":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c3/fe/ca/c3feca48-dfa0-cb40-649e-eea14ba24b65/196874206959.jpg/600x600bb.jpg","1472":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f9/1f/b8/f91fb88f-3a37-9136-8c1c-c0288144b70b/885288145564.jpg/600x600bb.jpg","1473":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/66/98/52/669852ea-1095-af0c-e6a8-40ae7ae627e6/1200220532711.jpg/600x600bb.jpg","1474":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b7/3a/a6/b73aa6eb-1232-a54c-26fa-ac0f2c128444/1200220630684.jpg/600x600bb.jpg","1475":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1c/5d/9c/1c5d9cd7-465f-4625-1597-d041edaf7070/823375476696_Cover.jpg/600x600bb.jpg","1476":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d3/6a/e7/d36ae784-84be-5811-5cc2-ce4dc9ae7611/196874897980.jpg/600x600bb.jpg","1477":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/38/68/e1/3868e153-6726-2e72-04b8-2421a2bda2eb/26UMGIM82358.rgb.jpg/600x600bb.jpg","1478":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/90/fe/a5/90fea539-c0a1-6165-5944-1d6ef3c0e5bf/25UM2IM01378.rgb.jpg/600x600bb.jpg","1479":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/89/54/508954b8-eda8-8c05-17c9-e0f6f0e6f8b0/820233141291.jpg/600x600bb.jpg","1480":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/10/bf/0b/10bf0b7a-bd1e-1abd-033a-0d38302210b8/25UM1IM19421.rgb.jpg/600x600bb.jpg","1481":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8f/33/48/8f33486a-f283-3f4b-9d40-47dcadb142fd/620471.jpg/600x600bb.jpg","1482":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/18/09/f4/1809f4ad-3fdf-5fe2-d3d7-d81aa75c44cd/25UMGIM59910.rgb.jpg/600x600bb.jpg","1483":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ef/bb/7a/efbb7a90-068e-66d0-bbb0-4891811ecec2/199806859575.jpg/600x600bb.jpg","1484":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f1/8d/bf/f18dbf94-7bfc-cd1d-5600-bf942ebc4e37/199806247143.jpg/600x600bb.jpg","1485":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f5/a6/33/f5a63325-8bd8-7e36-8850-878e2522169e/196873615486.jpg/600x600bb.jpg","1486":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/33/0e/99/330e9941-a43d-15c3-cb87-eee6ca820a5b/196873519197.jpg/600x600bb.jpg","1487":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/ad/0d/78ad0d83-ebb7-784e-05f0-b09e8721af34/199066454459.jpg/600x600bb.jpg","1488":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2f/c6/44/2fc6443d-0244-5878-9cad-4935fba4c8df/198704478888_Cover.jpg/600x600bb.jpg","1489":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ac/7a/7c/ac7a7ca4-4f64-697e-a1ab-d92edd61ce16/5021732735362.jpg/600x600bb.jpg","1490":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0b/f4/45/0bf4453c-1cc2-dd13-6c88-18aa74ccd37e/198704345081_Cover.jpg/600x600bb.jpg","1491":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0d/f4/1a/0df41afe-de70-57dc-f55c-1fa385cca128/198704556951_Cover.jpg/600x600bb.jpg","1492":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6f/e7/87/6fe78771-6f7e-ea5e-702e-b78e2ea93f67/198704683398_Cover.jpg/600x600bb.jpg","1493":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/42/eb/dd/42ebdd17-feb7-56c0-2f66-0a392cdc398d/198704655081_Cover.jpg/600x600bb.jpg","1494":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/db/33/16/db33162b-1db4-5ad7-a818-3b16a5ae4bf0/198704617867_Cover.jpg/600x600bb.jpg","1495":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/23/b5/7f/23b57f5f-84e1-ff9f-c368-3b33eb91935f/196872753066.jpg/600x600bb.jpg","1496":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cd/d3/f9/cdd3f95d-4994-4493-6b13-84d7db9e1271/5021732981240.jpg/600x600bb.jpg","1497":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f2/a5/fb/f2a5fb37-5b82-fc92-7714-1df72db7d683/196873025087.jpg/600x600bb.jpg","1498":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/65/17/56/65175632-33a3-e3d8-128b-8b2af2e860c2/196871296328.jpg/600x600bb.jpg","1499":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8b/fd/16/8bfd16d9-19f3-57d0-07fe-888af7c6e20b/196873074146.jpg/600x600bb.jpg","1500":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2a/e5/0b/2ae50b37-64d9-7161-5c4e-209e1e7579ff/196873482958.jpg/600x600bb.jpg","1501":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/43/82/1a/43821a98-3888-7c73-cb2d-bcdc2d928c9f/5054197967146.jpg/600x600bb.jpg","1502":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/45/e0/ad45e0ce-de9f-cf9e-2c37-c15f6e145934/196871999434.jpg/600x600bb.jpg","1503":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/07/c0/4d/07c04dcc-6dbe-8b27-530e-ef9ab9a6c50e/196871776172.jpg/600x600bb.jpg","1504":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/78/3b/65/783b6546-bf40-4583-1064-1d4946a82f50/196871978293.jpg/600x600bb.jpg","1505":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/51/1e/0e511e91-3327-6fe2-c0cf-b0ef3a34d941/196872618396.jpg/600x600bb.jpg","1506":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a0/60/94/a060947c-54d8-0fad-c558-eed12600224c/24UMGIM62705.rgb.jpg/600x600bb.jpg","1507":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ec/5c/b8/ec5cb83e-f24f-9984-56ac-8402b522368d/24UMGIM13229.rgb.jpg/600x600bb.jpg","1508":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/40/f9/b2/40f9b20b-db7e-0619-e8c0-a6724e07a8fa/199066458877.jpg/600x600bb.jpg","1509":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d0/a3/3f/d0a33f2c-874e-1445-8e98-fb0f288770a2/197190852646.jpg/600x600bb.jpg","1510":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/77/11/de/7711de73-e4f3-0abd-a21b-874b04eb252c/5021732381712.jpg/600x600bb.jpg","1511":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6a/51/48/6a51482e-80a2-62a4-fae5-22e6b2daf774/5021732523945.jpg/600x600bb.jpg","1512":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d3/28/de/d328de18-923d-f805-96c5-1fd48c043a3d/198846302911.jpg/600x600bb.jpg","1513":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/39/1c/70/391c702e-c446-3b00-310f-3ac914a17376/085365665804.jpg/600x600bb.jpg","1514":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d2/dd/a0/d2dda0eb-374f-7fce-997c-ebac338c3740/3617661054470.jpg/600x600bb.jpg","1515":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/29/67/ae/2967ae42-d3bd-97f8-9794-e5d5622d0ebd/196871965828.jpg/600x600bb.jpg","1516":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/17/1a/f2/171af289-c5ba-1144-667a-c9e60411abce/198704028618_Cover.jpg/600x600bb.jpg","1517":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/76/05/f5/7605f513-54e7-31fb-56fe-6d0085c75a0d/196922890154_Cover.jpg/600x600bb.jpg","1518":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/24/96/d0/2496d018-2302-0286-637f-b1095e0cfe6c/3617663704557.jpg/600x600bb.jpg","1519":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8d/76/23/8d762346-51e2-ebc7-fead-2a78c334f1dc/196872148862.jpg/600x600bb.jpg","1520":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b9/e2/13/b9e213ad-52bb-5806-9ca1-791d652175a9/198391809125.jpg/600x600bb.jpg","1521":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2c/9f/06/2c9f06d3-f86b-eeb2-1443-1718367bdefa/196871905527.jpg/600x600bb.jpg","1522":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0b/22/a0/0b22a0e6-95ce-513e-df3e-27c274dc5cbe/5021732481627.jpg/600x600bb.jpg","1523":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b6/f2/01/b6f20168-3f31-17f0-fdfa-4eaf8bff31f0/5021732534538.jpg/600x600bb.jpg","1524":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/21/cb/71/21cb712f-72d3-a52b-736e-7b94b0ca1fca/196872176179.jpg/600x600bb.jpg","1525":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0c/9b/3a/0c9b3a47-44a5-d531-896e-a8beb8df44c2/198588035313.jpg/600x600bb.jpg","1526":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/7a/65/eb/7a65eb44-4fe5-c4a0-b943-d4c03781f7c5/196871619264.jpg/600x600bb.jpg","1527":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b9/63/35/b963350a-2070-cd93-5b10-0dc8f782870b/24UMGIM22547.rgb.jpg/600x600bb.jpg","1528":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/96/a4/0e96a432-f80d-8e28-a28d-6b692a832550/7945.jpg/600x600bb.jpg","1529":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/88/34/51/8834519f-4037-3675-200f-5d9c3bb6895a/23UMGIM43475.rgb.jpg/600x600bb.jpg","1530":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/16/98/24/169824d0-de71-50f0-3daf-dcc8686bc361/196589938466.jpg/600x600bb.jpg","1531":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/92/c3/76/92c376a9-5571-132b-2d3d-f18cf7cb367b/5054197559709.jpg/600x600bb.jpg","1532":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/5a/19/a2/5a19a235-9a79-1fc5-0ab0-e90380342449/196589989758.jpg/600x600bb.jpg","1533":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b1/9b/95/b19b9506-5696-ad86-1c85-d198503adfbf/816144021906_Cover.jpg/600x600bb.jpg","1534":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c0/71/34/c0713495-8299-e0cd-afb6-b3dc59c9cb02/197189040207.jpg/600x600bb.jpg","1535":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/19/71/ba/1971ba28-4052-2970-e145-65a08e2cf265/197190228724.jpg/600x600bb.jpg","1536":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b0/e4/ac/b0e4ac99-eb38-7370-ea50-0bcf0bcbb054/196589949080.jpg/600x600bb.jpg","1537":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/14/54/f1/1454f160-c956-7727-46dc-5101bb109494/197187714988.jpg/600x600bb.jpg","1538":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a8/bf/b2/a8bfb26d-20e0-87e0-e465-000685474103/196871105804.jpg/600x600bb.jpg","1539":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/3f/f1/70/3ff170d9-6455-7d32-bbbc-d2ab58cf747d/196871133418.jpg/600x600bb.jpg","1540":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3f/ec/7e/3fec7ec0-2301-5c0e-84cd-8d000339ab3f/197188401870.jpg/600x600bb.jpg","1541":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b6/74/4d/b6744dbd-77ed-413a-3777-5ac6a2e780eb/197188732554.jpg/600x600bb.jpg","1542":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/66/a4/95/66a49577-b4e7-0052-a01d-0675cc69759e/5054197658266.jpg/600x600bb.jpg","1543":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6b/3d/bd/6b3dbd36-e8b2-ffd9-ddc6-9d6aa5544acf/196871419857.jpg/600x600bb.jpg","1544":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b3/6d/98/b36d987d-d51f-aa5d-2ebd-26b3457a980f/197189037146.jpg/600x600bb.jpg","1545":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/07/90/2b/07902bac-109b-473e-02aa-b8e4dc419b42/197190037470.jpg/600x600bb.jpg","1546":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/88/70/848870d0-f6dd-9fa2-40bc-bfc06f1591c6/23UMGIM09623.rgb.jpg/600x600bb.jpg","1547":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/31/80/c4/3180c4d5-2c38-f0f7-51f3-ab423f5b4117/197188090562.jpg/600x600bb.jpg","1548":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ec/da/2c/ecda2c7c-ecf6-fb55-d1eb-dcb614f6ad9d/196589909787.jpg/600x600bb.jpg","1549":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/3d/2e/e0/3d2ee0a7-0cff-afeb-c56d-22cc96c4c64c/196589878410.jpg/600x600bb.jpg","1550":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/95/96/ab/9596ab7c-86fc-2331-55c2-aad731dc95ec/196589880208.jpg/600x600bb.jpg","1551":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2e/38/ed/2e38ed11-3598-c8da-9be7-0f27ec5650fd/23UMGIM43749.rgb.jpg/600x600bb.jpg","1552":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4e/ea/1a/4eea1a32-181f-eb3f-5253-ea405b1cf030/196922729812_Cover.jpg/600x600bb.jpg","1553":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ad/6e/4e/ad6e4e93-22b0-1d5a-3d50-5e5ef6a38071/196922624278_Cover.jpg/600x600bb.jpg","1554":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b3/4d/80/b34d8011-a601-ed1c-8df5-cb80d932144c/8445162906302.jpg/600x600bb.jpg","1555":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/02/bf/86/02bf8677-6cde-f30b-cc8a-7704f46807ca/196871372022.jpg/600x600bb.jpg","1556":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/22/95/6b/22956ba2-e907-db4e-bc33-30c9d92890d8/199538997798.jpg/600x600bb.jpg","1557":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b3/0b/cc/b30bcc97-4427-1d89-3058-88fc7d22bd5a/3617225145033.jpg/600x600bb.jpg","1558":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/96/ca/40/96ca4080-4188-d54a-c26a-4c5be02299a9/196871038362.jpg/600x600bb.jpg","1559":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/5c/9e/0a/5c9e0a20-8c3b-e8fd-895e-97bf3253dc9f/771.jpg/600x600bb.jpg","1560":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/64/40/d8/6440d88b-ae4f-208f-faff-422d16018ee4/1963621190835_Cover.jpg/600x600bb.jpg","1561":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d6/bf/05/d6bf05d9-404b-0696-23bb-acc3c1b4e1e5/196922687280_Cover.jpg/600x600bb.jpg","1562":"https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/9c/dd/76/9cdd767d-ac87-9203-ce4a-2aa0ff813c54/1963621125370_cover.jpg/600x600bb.jpg","1563":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6b/b5/9a/6bb59a78-aebf-667f-09dd-45c427aa7cc6/196589849861.jpg/600x600bb.jpg","1564":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8e/4d/c6/8e4dc662-e848-84c4-fbf8-74250e70bfdc/196589774842.jpg/600x600bb.jpg","1565":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2b/5b/21/2b5b21ed-bad2-9e27-15cb-42efd43d304a/5054197719547.jpg/600x600bb.jpg","1566":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fc/59/da/fc59da8c-817f-ee5b-3615-9f889f907e69/196871480031.jpg/600x600bb.jpg","1567":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/04/55/e0/0455e0ae-d71b-96b4-1c15-226d2cea26e8/5054197879449.jpg/600x600bb.jpg","1568":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/cb/6d/46/cb6d46c3-968c-6d2d-2b38-a2e2eeeff723/196871523004.jpg/600x600bb.jpg","1569":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c4/53/d3/c453d32f-4284-7685-2357-c51612657e4e/196871207393.jpg/600x600bb.jpg","1570":"https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/35/0d/30/350d304f-83a4-939d-83b3-08c6a212672c/22UM1IM36507.rgb.jpg/600x600bb.jpg","1571":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9a/4b/4d/9a4b4d48-032f-b565-9edb-23719d7088a0/197190572216.jpg/600x600bb.jpg","978":"https://upload.wikimedia.org/wikipedia/en/e/ee/Avengers_Doomsday_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","979":"https://upload.wikimedia.org/wikipedia/en/9/9d/You_Can_See_Everything_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","980":"https://upload.wikimedia.org/wikipedia/en/d/da/The_Hunger_Games_-_Sunrise_on_the_Reaping_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","981":"https://upload.wikimedia.org/wikipedia/en/d/dc/Jailer_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","982":"https://upload.wikimedia.org/wikipedia/en/7/7b/Dune_Part_Three_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","983":"https://upload.wikimedia.org/wikipedia/en/3/3b/Scene_%282026_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","984":"https://upload.wikimedia.org/wikipedia/en/4/4f/Clayface_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","985":"https://upload.wikimedia.org/wikipedia/en/9/90/The_Odyssey_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","986":"https://upload.wikimedia.org/wikipedia/en/a/aa/Wildwood_2026_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","987":"https://upload.wikimedia.org/wikipedia/en/0/09/Godzilla_Minus_Zero_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","988":"https://upload.wikimedia.org/wikipedia/en/4/48/Ramayana_Part_1_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","989":"https://upload.wikimedia.org/wikipedia/en/3/31/Eetha_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","990":"https://upload.wikimedia.org/wikipedia/en/9/9a/Spider-Man_Brand_New_Day_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","991":"https://upload.wikimedia.org/wikipedia/en/f/f0/Maatrubhumi_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","992":"https://upload.wikimedia.org/wikipedia/en/c/ca/Ebenezer_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","993":"https://upload.wikimedia.org/wikipedia/en/0/05/Obsession_theatrical_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","994":"https://upload.wikimedia.org/wikipedia/en/a/a3/Wicker_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","995":"https://upload.wikimedia.org/wikipedia/en/3/3a/O.M_Operation_Mole.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","996":"https://upload.wikimedia.org/wikipedia/en/4/44/Wild_Horse_Nine_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","997":"https://upload.wikimedia.org/wikipedia/en/f/f2/Primetime_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","998":"https://upload.wikimedia.org/wikipedia/en/5/5e/I_Play_Rocky_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","999":"https://upload.wikimedia.org/wikipedia/en/a/a2/The_Further_Mis-Adventures_of_Cliff_Booth_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1000":"https://upload.wikimedia.org/wikipedia/en/3/3c/Resident_Evil_2026_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1001":"https://upload.wikimedia.org/wikipedia/en/d/d4/Street_Fighter_2026_film_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1002":"https://upload.wikimedia.org/wikipedia/en/f/fd/King_%28Hindi_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1003":"https://upload.wikimedia.org/wikipedia/en/1/15/La_Bola_Negra_Teaser.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1004":"https://upload.wikimedia.org/wikipedia/en/d/d9/Drishyam-_The_Conclusion_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1005":"https://upload.wikimedia.org/wikipedia/en/7/72/The_Mosquito_Bowl_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1006":"https://upload.wikimedia.org/wikipedia/en/7/72/Hexed_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1007":"https://upload.wikimedia.org/wikipedia/en/3/3d/Backrooms_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1008":"https://upload.wikimedia.org/wikipedia/en/6/60/Verity_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1009":"https://upload.wikimedia.org/wikipedia/en/7/7e/The_End_of_Oak_Street_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1010":"https://upload.wikimedia.org/wikipedia/en/d/d6/Baththa_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1011":"https://upload.wikimedia.org/wikipedia/en/4/49/Heart_of_the_Beast_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1012":"https://upload.wikimedia.org/wikipedia/en/2/22/Dorothy_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1013":"https://upload.wikimedia.org/wikipedia/en/f/f9/The_Invite_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1014":"https://upload.wikimedia.org/wikipedia/en/7/73/Werwulf_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1015":"https://upload.wikimedia.org/wikipedia/en/1/18/Steps_2026_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1016":"https://upload.wikimedia.org/wikipedia/en/0/0e/Official_poster_for_the_Hanuman_Ansh_%282026%29_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1017":"https://upload.wikimedia.org/wikipedia/en/c/cf/Yeh_Prem_Mol_Liya_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1018":"https://upload.wikimedia.org/wikipedia/en/1/14/Ray_Gunn_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1019":"https://upload.wikimedia.org/wikipedia/en/d/d2/Aakasamlo_Oka_Tara.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1020":"https://upload.wikimedia.org/wikipedia/en/3/3b/Project_Hail_Mary_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1021":"https://upload.wikimedia.org/wikipedia/en/8/8a/Avengers_Endgame_Encore_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1022":"https://upload.wikimedia.org/wikipedia/en/8/82/Ranabaali_2026_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1023":"https://upload.wikimedia.org/wikipedia/en/d/d2/Other_Mommy_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1024":"https://upload.wikimedia.org/wikipedia/en/7/7b/Digger_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1025":"https://upload.wikimedia.org/wikipedia/en/4/4d/Buddy_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1026":"https://upload.wikimedia.org/wikipedia/en/9/95/Behemoth%21_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1027":"https://upload.wikimedia.org/wikipedia/en/e/ef/Mookuthi_Amman_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1028":"https://upload.wikimedia.org/wikipedia/en/8/89/Guarding_Stars_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1029":"https://upload.wikimedia.org/wikipedia/en/e/e4/The_Cat_in_the_Hat_%282026_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1030":"https://upload.wikimedia.org/wikipedia/en/c/c3/Disclosure_Day_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1031":"https://upload.wikimedia.org/wikipedia/en/0/08/Mr._Irrelevant_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1032":"https://upload.wikimedia.org/wikipedia/en/8/8b/The_Man_with_the_Bag_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1033":"https://upload.wikimedia.org/wikipedia/en/6/68/The_Dog_Stars_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1034":"https://upload.wikimedia.org/wikipedia/en/8/8f/Club_Kid_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1035":"https://upload.wikimedia.org/wikipedia/en/1/18/Whalefall_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1036":"https://upload.wikimedia.org/wikipedia/en/c/c8/Dhurandhar-_The_Revenge_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1037":"https://upload.wikimedia.org/wikipedia/en/d/dc/Elsinore_Theatrical_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1038":"https://upload.wikimedia.org/wikipedia/en/c/c8/Udta_Teer_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1039":"https://upload.wikimedia.org/wikipedia/en/f/f3/Madden_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1040":"https://upload.wikimedia.org/wikipedia/en/6/6d/Weapons_film_2025.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1041":"https://upload.wikimedia.org/wikipedia/en/f/f4/Gunmaaster_G9_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1042":"https://upload.wikimedia.org/wikipedia/en/0/0b/Toxic-_A_Fairy_Tale_for_Grown-Ups_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1043":"https://upload.wikimedia.org/wikipedia/en/1/1d/Jumanji_Open_World_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1044":"https://upload.wikimedia.org/wikipedia/en/f/f1/Heartland_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1045":"https://upload.wikimedia.org/wikipedia/en/e/e3/Paper_Tiger_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1046":"https://upload.wikimedia.org/wikipedia/en/f/ff/Love_of_Your_Life_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1047":"https://upload.wikimedia.org/wikipedia/en/3/39/Artificial_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1048":"https://upload.wikimedia.org/wikipedia/en/9/92/How_to_Rob_a_Bank_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1049":"https://upload.wikimedia.org/wikipedia/en/e/e0/Sense_and_Sensibility%2C_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1050":"https://upload.wikimedia.org/wikipedia/en/5/54/The_Drama_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1051":"https://upload.wikimedia.org/wikipedia/en/7/77/Klara_and_the_Sun_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1052":"https://upload.wikimedia.org/wikipedia/en/0/03/Hope_%282026_film%29_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1053":"https://upload.wikimedia.org/wikipedia/en/4/48/In_a_holidaze.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1054":"https://upload.wikimedia.org/wikipedia/en/6/6f/Breeder_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1055":"https://upload.wikimedia.org/wikipedia/en/4/40/Mirzapur_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1056":"https://upload.wikimedia.org/wikipedia/en/0/03/Ali_G%2C_Who_Iz_I%3F_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1057":"https://upload.wikimedia.org/wikipedia/en/e/e1/Josephine_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1058":"https://upload.wikimedia.org/wikipedia/en/c/c0/Coyote_vs._Acme_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1059":"https://upload.wikimedia.org/wikipedia/en/c/ce/Dhurandhar_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1060":"https://upload.wikimedia.org/wikipedia/en/6/65/Forgotten_Island_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1061":"https://upload.wikimedia.org/wikipedia/en/7/7c/Daayra_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1062":"https://upload.wikimedia.org/wikipedia/en/a/a2/Violent_Night_2_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1063":"https://upload.wikimedia.org/wikipedia/en/3/33/Focker_In-Law_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1064":"https://upload.wikimedia.org/wikipedia/en/6/61/Animals_2026_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1065":"https://upload.wikimedia.org/wikipedia/en/3/37/Michael_%282026_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1066":"https://upload.wikimedia.org/wikipedia/en/f/f2/Fjord_%282026%29_Theatrical_Release_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1067":"https://upload.wikimedia.org/wikipedia/en/a/a1/The_Social_Reckoning_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1068":"https://upload.wikimedia.org/wikipedia/en/8/86/Possible_Love_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1069":"https://upload.wikimedia.org/wikipedia/en/b/bb/The_Paradise_%282026_Indian_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1070":"https://upload.wikimedia.org/wikipedia/en/c/c4/Ghost_Soldier_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1071":"https://upload.wikimedia.org/wikipedia/en/5/5d/One_Battle_After_Another.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1072":"https://upload.wikimedia.org/wikipedia/en/6/68/Tony_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1073":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/1600x960_1.jpg/960px-1600x960_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","1074":"https://upload.wikimedia.org/wikipedia/en/f/f1/The_Vvaan_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1075":"https://upload.wikimedia.org/wikipedia/en/2/22/Vishwanath_%26_Sons_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1076":"https://upload.wikimedia.org/wikipedia/en/2/23/The_Cycle_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1077":"https://upload.wikimedia.org/wikipedia/en/a/ac/I%27m_Game_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1078":"https://upload.wikimedia.org/wikipedia/en/7/72/John_Doe_film_poster.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1079":"https://upload.wikimedia.org/wikipedia/en/d/d7/The_Uprising_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1080":"https://upload.wikimedia.org/wikipedia/en/4/47/Practical_Magic_2_%28film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1081":"https://upload.wikimedia.org/wikipedia/en/7/73/The_Debut_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1082":"https://upload.wikimedia.org/wikipedia/en/a/a5/A_Dog%27s_Perfect_Christmas_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1083":"https://upload.wikimedia.org/wikipedia/en/4/40/Bouma_Malayalam_Movie_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1084":"https://upload.wikimedia.org/wikipedia/en/4/4e/Pressure_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1085":"https://upload.wikimedia.org/wikipedia/en/e/e3/Nayyi_Navelli_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1086":"https://upload.wikimedia.org/wikipedia/en/e/eb/Bad_Apples_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1087":"https://upload.wikimedia.org/wikipedia/en/e/ef/Vrushakarma_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1088":"https://upload.wikimedia.org/wikipedia/en/3/32/By_Any_Means_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1089":"https://upload.wikimedia.org/wikipedia/en/9/93/KPDHposter.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1090":"https://upload.wikimedia.org/wikipedia/en/b/b4/Bethlehem_Kudumba_Unit_Movie_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1091":"https://upload.wikimedia.org/wikipedia/en/5/5b/Way_of_the_Warrior_Kid_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1092":"https://upload.wikimedia.org/wikipedia/en/0/08/Toy_Story_5_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1093":"https://upload.wikimedia.org/wikipedia/en/9/92/Give_Me_Some_Sugah_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1094":"https://upload.wikimedia.org/wikipedia/en/f/f1/Bad_Day_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1095":"https://upload.wikimedia.org/wikipedia/en/6/6d/The_Death_of_Robin_Hood_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1096":"https://upload.wikimedia.org/wikipedia/en/8/83/Hokum_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1097":"https://upload.wikimedia.org/wikipedia/en/0/08/The_Angry_Birds_Movie_3_teaser_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1098":"https://upload.wikimedia.org/wikipedia/en/5/5c/Insidious-out-of-the-further-poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1099":"https://upload.wikimedia.org/wikipedia/en/a/a0/Prahaar-_The_Untold_Story_of_Ujjwal_Nikam_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1100":"https://upload.wikimedia.org/wikipedia/en/0/08/DrummerBoy.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1101":"https://upload.wikimedia.org/wikipedia/en/5/58/Supergirl_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1102":"https://upload.wikimedia.org/wikipedia/en/b/ba/Marty_Supreme_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1103":"https://upload.wikimedia.org/wikipedia/en/e/e0/Jimmy_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1104":"https://upload.wikimedia.org/wikipedia/en/8/8f/The_Sheep_Detectives_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1105":"https://upload.wikimedia.org/wikipedia/en/0/09/Masters_of_the_Universe_2026_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1106":"https://upload.wikimedia.org/wikipedia/en/a/aa/Clashing_Through_the_Snow_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1107":"https://upload.wikimedia.org/wikipedia/en/a/a3/Your_Mother_Your_Mother_Your_Mother_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1108":"https://upload.wikimedia.org/wikipedia/en/a/a0/Karuppu_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1109":"https://upload.wikimedia.org/wikipedia/en/f/fb/Confession_%282026_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1110":"https://upload.wikimedia.org/wikipedia/en/b/b0/Teenage_Sex_and_Death_at_Camp_Miasma_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1111":"https://upload.wikimedia.org/wikipedia/en/0/03/NAZA_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1112":"https://upload.wikimedia.org/wikipedia/en/9/95/Avatar_Fire_and_Ash_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1113":"https://upload.wikimedia.org/wikipedia/en/3/34/Immortal_2026_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1114":"https://upload.wikimedia.org/wikipedia/en/9/9b/418_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1115":"https://upload.wikimedia.org/wikipedia/en/a/a4/Evil_Dead_Burn_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1116":"https://upload.wikimedia.org/wikipedia/en/c/cd/The_Only_Living_Pickpocket_in_New_York_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1117":"https://upload.wikimedia.org/wikipedia/en/7/73/Fatherland_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1118":"https://upload.wikimedia.org/wikipedia/en/6/64/Tenzing_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1119":"https://upload.wikimedia.org/wikipedia/en/c/c2/Scream_7_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1120":"https://upload.wikimedia.org/wikipedia/en/a/a3/Remain_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1121":"https://upload.wikimedia.org/wikipedia/en/b/b8/28_Years_Later%2C_The_Bone_Temple_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1122":"https://upload.wikimedia.org/wikipedia/en/9/90/BatmanKnightfallTrilogyLogo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1123":"https://upload.wikimedia.org/wikipedia/en/b/bf/The_Super_Mario_Galaxy_Movie_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1124":"https://upload.wikimedia.org/wikipedia/en/a/a7/Train_%282026_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1125":"https://upload.wikimedia.org/wikipedia/en/2/2c/Vibe_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1126":"https://upload.wikimedia.org/wikipedia/en/8/8b/Proxies_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1127":"https://upload.wikimedia.org/wikipedia/en/c/c1/Moana_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1128":"https://static.tvmaze.com/uploads/images/original_untouched/631/1579100.jpg","1129":"https://static.tvmaze.com/uploads/images/original_untouched/576/1441465.jpg","1130":"https://static.tvmaze.com/uploads/images/original_untouched/643/1609685.jpg","1131":"https://static.tvmaze.com/uploads/images/original_untouched/538/1346137.jpg","1132":"https://static.tvmaze.com/uploads/images/original_untouched/625/1563985.jpg","1133":"https://static.tvmaze.com/uploads/images/original_untouched/595/1489375.jpg","1134":"https://static.tvmaze.com/uploads/images/original_untouched/571/1429206.jpg","1135":"https://static.tvmaze.com/uploads/images/original_untouched/615/1537678.jpg","1136":"https://static.tvmaze.com/uploads/images/original_untouched/606/1516776.jpg","1138":"https://static.tvmaze.com/uploads/images/original_untouched/649/1623432.jpg","1139":"https://static.tvmaze.com/uploads/images/original_untouched/560/1400108.jpg","1140":"https://static.tvmaze.com/uploads/images/original_untouched/522/1307305.jpg","1141":"https://static.tvmaze.com/uploads/images/original_untouched/540/1351739.jpg","1142":"https://static.tvmaze.com/uploads/images/original_untouched/577/1443502.jpg","1143":"https://static.tvmaze.com/uploads/images/original_untouched/564/1410392.jpg","1144":"https://static.tvmaze.com/uploads/images/original_untouched/566/1416131.jpg","1145":"https://static.tvmaze.com/uploads/images/original_untouched/610/1525084.jpg","1147":"https://static.tvmaze.com/uploads/images/original_untouched/616/1540073.jpg","1148":"https://static.tvmaze.com/uploads/images/original_untouched/565/1413769.jpg","1149":"https://static.tvmaze.com/uploads/images/original_untouched/585/1464527.jpg","1150":"https://static.tvmaze.com/uploads/images/original_untouched/648/1620424.jpg","1151":"https://static.tvmaze.com/uploads/images/original_untouched/541/1354530.jpg","1152":"https://static.tvmaze.com/uploads/images/original_untouched/532/1331005.jpg","1153":"https://static.tvmaze.com/uploads/images/original_untouched/571/1429745.jpg","1154":"https://static.tvmaze.com/uploads/images/original_untouched/598/1495771.jpg","1155":"https://static.tvmaze.com/uploads/images/original_untouched/581/1454779.jpg","1156":"https://static.tvmaze.com/uploads/images/original_untouched/626/1565727.jpg","1157":"https://static.tvmaze.com/uploads/images/original_untouched/641/1604671.jpg","1158":"https://static.tvmaze.com/uploads/images/original_untouched/569/1424742.jpg","1159":"https://static.tvmaze.com/uploads/images/original_untouched/626/1565897.jpg","1160":"https://static.tvmaze.com/uploads/images/original_untouched/558/1395002.jpg","1161":"https://static.tvmaze.com/uploads/images/original_untouched/626/1566546.jpg","1162":"https://static.tvmaze.com/uploads/images/original_untouched/556/1392080.jpg","1163":"https://static.tvmaze.com/uploads/images/original_untouched/627/1569777.jpg","1164":"https://static.tvmaze.com/uploads/images/original_untouched/563/1407927.jpg","1165":"https://static.tvmaze.com/uploads/images/original_untouched/568/1422380.jpg","1166":"https://static.tvmaze.com/uploads/images/original_untouched/571/1427535.jpg","1167":"https://static.tvmaze.com/uploads/images/original_untouched/612/1532216.jpg","1168":"https://static.tvmaze.com/uploads/images/original_untouched/608/1522151.jpg","1169":"https://static.tvmaze.com/uploads/images/original_untouched/552/1382447.jpg","1170":"https://static.tvmaze.com/uploads/images/original_untouched/623/1559541.jpg","1171":"https://static.tvmaze.com/uploads/images/original_untouched/580/1452461.jpg","1172":"https://static.tvmaze.com/uploads/images/original_untouched/516/1291950.jpg","1173":"https://static.tvmaze.com/uploads/images/original_untouched/619/1549194.jpg","1174":"https://static.tvmaze.com/uploads/images/original_untouched/532/1330402.jpg","1175":"https://static.tvmaze.com/uploads/images/original_untouched/532/1330111.jpg","1176":"https://static.tvmaze.com/uploads/images/original_untouched/555/1388722.jpg","1177":"https://static.tvmaze.com/uploads/images/original_untouched/540/1352268.jpg","1178":"https://static.tvmaze.com/uploads/images/original_untouched/631/1579187.jpg","1179":"https://static.tvmaze.com/uploads/images/original_untouched/566/1416522.jpg","1180":"https://static.tvmaze.com/uploads/images/original_untouched/643/1609354.jpg","1181":"https://static.tvmaze.com/uploads/images/original_untouched/595/1489332.jpg","1182":"https://static.tvmaze.com/uploads/images/original_untouched/592/1481086.jpg","1183":"https://static.tvmaze.com/uploads/images/original_untouched/596/1491030.jpg","1184":"https://static.tvmaze.com/uploads/images/original_untouched/620/1551556.jpg","1185":"https://static.tvmaze.com/uploads/images/original_untouched/607/1518036.jpg","1186":"https://static.tvmaze.com/uploads/images/original_untouched/568/1421214.jpg","1187":"https://static.tvmaze.com/uploads/images/original_untouched/529/1324657.jpg","1188":"https://static.tvmaze.com/uploads/images/original_untouched/539/1347795.jpg","1189":"https://static.tvmaze.com/uploads/images/original_untouched/567/1418325.jpg","1190":"https://static.tvmaze.com/uploads/images/original_untouched/544/1361707.jpg","1191":"https://static.tvmaze.com/uploads/images/original_untouched/570/1425636.jpg","1192":"https://static.tvmaze.com/uploads/images/original_untouched/531/1329436.jpg","1193":"https://static.tvmaze.com/uploads/images/original_untouched/558/1395109.jpg","1194":"https://static.tvmaze.com/uploads/images/original_untouched/582/1455877.jpg","1195":"https://static.tvmaze.com/uploads/images/original_untouched/557/1392509.jpg","1196":"https://static.tvmaze.com/uploads/images/original_untouched/557/1394180.jpg","1197":"https://static.tvmaze.com/uploads/images/original_untouched/625/1563140.jpg","1198":"https://static.tvmaze.com/uploads/images/original_untouched/620/1551213.jpg","1199":"https://static.tvmaze.com/uploads/images/original_untouched/616/1541753.jpg","1200":"https://static.tvmaze.com/uploads/images/original_untouched/644/1611239.jpg","1201":"https://static.tvmaze.com/uploads/images/original_untouched/632/1582262.jpg","1202":"https://static.tvmaze.com/uploads/images/original_untouched/523/1309660.jpg","1203":"https://static.tvmaze.com/uploads/images/original_untouched/598/1495158.jpg","1204":"https://static.tvmaze.com/uploads/images/original_untouched/632/1581532.jpg","1205":"https://static.tvmaze.com/uploads/images/original_untouched/601/1503885.jpg","1206":"https://static.tvmaze.com/uploads/images/original_untouched/624/1561696.jpg","1207":"https://static.tvmaze.com/uploads/images/original_untouched/519/1298754.jpg","1208":"https://static.tvmaze.com/uploads/images/original_untouched/542/1357365.jpg","1209":"https://static.tvmaze.com/uploads/images/original_untouched/608/1520618.jpg","1210":"https://static.tvmaze.com/uploads/images/original_untouched/569/1424812.jpg","1211":"https://static.tvmaze.com/uploads/images/original_untouched/526/1317110.jpg","1212":"https://static.tvmaze.com/uploads/images/original_untouched/530/1326817.jpg","1213":"https://static.tvmaze.com/uploads/images/original_untouched/585/1462874.jpg","1214":"https://static.tvmaze.com/uploads/images/original_untouched/623/1559488.jpg","1215":"https://static.tvmaze.com/uploads/images/original_untouched/535/1338826.jpg","1216":"https://static.tvmaze.com/uploads/images/original_untouched/594/1487292.jpg","1217":"https://static.tvmaze.com/uploads/images/original_untouched/650/1625103.jpg","1218":"https://static.tvmaze.com/uploads/images/original_untouched/546/1365579.jpg","1219":"https://static.tvmaze.com/uploads/images/original_untouched/571/1429101.jpg","1220":"https://static.tvmaze.com/uploads/images/original_untouched/553/1383106.jpg","1221":"https://static.tvmaze.com/uploads/images/original_untouched/568/1421461.jpg","1222":"https://static.tvmaze.com/uploads/images/original_untouched/613/1532901.jpg","1223":"https://static.tvmaze.com/uploads/images/original_untouched/579/1448137.jpg","1224":"https://static.tvmaze.com/uploads/images/original_untouched/595/1488854.jpg","1225":"https://static.tvmaze.com/uploads/images/original_untouched/576/1441512.jpg","1226":"https://static.tvmaze.com/uploads/images/original_untouched/581/1454948.jpg","1227":"https://static.tvmaze.com/uploads/images/original_untouched/604/1510931.jpg","1228":"https://static.tvmaze.com/uploads/images/original_untouched/585/1463471.jpg","1229":"https://static.tvmaze.com/uploads/images/original_untouched/557/1394493.jpg","1230":"https://static.tvmaze.com/uploads/images/original_untouched/521/1303825.jpg","1231":"https://static.tvmaze.com/uploads/images/original_untouched/522/1305744.jpg","1232":"https://static.tvmaze.com/uploads/images/original_untouched/626/1567247.jpg","1233":"https://static.tvmaze.com/uploads/images/original_untouched/551/1379250.jpg","1234":"https://static.tvmaze.com/uploads/images/original_untouched/624/1560436.jpg","1235":"https://static.tvmaze.com/uploads/images/original_untouched/590/1475451.jpg","1236":"https://static.tvmaze.com/uploads/images/original_untouched/547/1369888.jpg","1237":"https://static.tvmaze.com/uploads/images/original_untouched/607/1517773.jpg","17":"https://cdn-images.dzcdn.net/images/cover/de5b9b704cd4ec36f8bf49beb3e17ba2/1000x1000-000000-80-0-0.jpg","428":"https://cdn-images.dzcdn.net/images/cover/e635a8510c1a74bc089b3566ebbb9cb8/1000x1000-000000-80-0-0.jpg","442":"https://cdn-images.dzcdn.net/images/cover/e436ce479d7467ae27249a070eaef556/1000x1000-000000-80-0-0.jpg","446":"https://cdn-images.dzcdn.net/images/cover/1cdbd3590068542284f9da5d2617e25b/1000x1000-000000-80-0-0.jpg","449":"https://cdn-images.dzcdn.net/images/cover/9ae37786add946c264df1a50345fc1ff/1000x1000-000000-80-0-0.jpg","452":"https://cdn-images.dzcdn.net/images/cover/4c16500d0180986bbca4d5a5769d8113/1000x1000-000000-80-0-0.jpg","456":"https://cdn-images.dzcdn.net/images/cover/8f9e1252bb3ee900f342a2c83a378922/1000x1000-000000-80-0-0.jpg","458":"https://cdn-images.dzcdn.net/images/cover/4d0dfaf6d522f5323aebcc85903d92ac/1000x1000-000000-80-0-0.jpg","462":"https://cdn-images.dzcdn.net/images/cover/be62b1479e0baf17d8f9beca911ee8cd/1000x1000-000000-80-0-0.jpg","465":"https://cdn-images.dzcdn.net/images/cover/d69633743530f65bae8dca2a3db93de2/1000x1000-000000-80-0-0.jpg","487":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8c/20/1f/8c201f03-7617-2d8b-3d8d-e0ba2d55041b/196872123784.jpg/600x600bb.jpg","490":"https://cdn-images.dzcdn.net/images/cover/519400e29d268f449cf00af879e71af6/1000x1000-000000-80-0-0.jpg","493":"https://cdn-images.dzcdn.net/images/cover/99bfc862c81431e2b794f45b8d627ab0/1000x1000-000000-80-0-0.jpg","494":"https://cdn-images.dzcdn.net/images/cover/2d2693e7624b9dc4689a0bd7970532bd/1000x1000-000000-80-0-0.jpg","495":"https://cdn-images.dzcdn.net/images/cover/7afcacc90a6157f3cc4e4f8c6b95f3a6/1000x1000-000000-80-0-0.jpg","496":"https://cdn-images.dzcdn.net/images/cover/638ad930e4f20376e8a2851d9c41be00/1000x1000-000000-80-0-0.jpg","498":"https://cdn-images.dzcdn.net/images/cover/122a6ace3852ad75a05aa435d17b38b3/1000x1000-000000-80-0-0.jpg","499":"https://cdn-images.dzcdn.net/images/cover/2af56dee5db12e4af6323afa26257ccf/1000x1000-000000-80-0-0.jpg","500":"https://cdn-images.dzcdn.net/images/cover/2cc429d96d3b86aa2f58c4ccf1c942a5/1000x1000-000000-80-0-0.jpg","503":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/06/04/db/0604db2a-2970-19e1-c550-21b2cf87dec1/098787088861.png/600x600bb.jpg","507":"https://cdn-images.dzcdn.net/images/cover/e2afba46536b64fbe89b77292073b958/1000x1000-000000-80-0-0.jpg","514":"https://cdn-images.dzcdn.net/images/cover/09ed4d352ba3b9992b9bc4a2aac12d32/1000x1000-000000-80-0-0.jpg","516":"https://cdn-images.dzcdn.net/images/cover/ad3dda2e1b770ad143d5dbfeb667fa39/1000x1000-000000-80-0-0.jpg","518":"https://cdn-images.dzcdn.net/images/cover/14e62ec4de9dd00e8b01e360e9f197a8/1000x1000-000000-80-0-0.jpg","519":"https://cdn-images.dzcdn.net/images/cover/e5017915a9e3143750b08462c882aeca/1000x1000-000000-80-0-0.jpg","522":"https://cdn-images.dzcdn.net/images/cover/6546a90c88e20e6e8f1dc519d64012ab/1000x1000-000000-80-0-0.jpg","523":"https://cdn-images.dzcdn.net/images/cover/c7f33de976b4c3465e2a5b230906c98e/1000x1000-000000-80-0-0.jpg","524":"https://cdn-images.dzcdn.net/images/cover/2997ab06ce41e0f172ae8033259daf53/1000x1000-000000-80-0-0.jpg","525":"https://cdn-images.dzcdn.net/images/cover/7bb0b356418fbb275c0c3db7259128d7/1000x1000-000000-80-0-0.jpg","527":"https://cdn-images.dzcdn.net/images/cover/b29d1070377b784384c2456093f96a66/1000x1000-000000-80-0-0.jpg","528":"https://cdn-images.dzcdn.net/images/cover/0a6f32569d4785c5ef82f581086f4302/1000x1000-000000-80-0-0.jpg","529":"https://cdn-images.dzcdn.net/images/cover/c9f9dbb45882f60cdcd4d66953aeaed7/1000x1000-000000-80-0-0.jpg","530":"https://cdn-images.dzcdn.net/images/cover/d1833fd04e46b042583fb0b67ca66013/1000x1000-000000-80-0-0.jpg","539":"https://cdn-images.dzcdn.net/images/cover/608e6114bb1e0a7f3a512538d7bd9248/1000x1000-000000-80-0-0.jpg","545":"https://cdn-images.dzcdn.net/images/cover/ba8921b0d681c9d432ca69f537b68ab5/1000x1000-000000-80-0-0.jpg","546":"https://cdn-images.dzcdn.net/images/cover/63593ab6be8e57a118b9b53784eda751/1000x1000-000000-80-0-0.jpg","547":"https://cdn-images.dzcdn.net/images/cover/c600c9333fec238b7ac9ee691817f7cc/1000x1000-000000-80-0-0.jpg","548":"https://cdn-images.dzcdn.net/images/cover/763cd442c23f5d9c64d8f9923a9e814c/1000x1000-000000-80-0-0.jpg","550":"https://cdn-images.dzcdn.net/images/cover/6a7fbeeb7632c81774d13d2bd0cc0f0b/1000x1000-000000-80-0-0.jpg","552":"https://cdn-images.dzcdn.net/images/cover/885b9bd8ed06098c8eddee790b81bca4/1000x1000-000000-80-0-0.jpg","553":"https://cdn-images.dzcdn.net/images/cover/853ec53d2c47f7c0170530db2ccc9353/1000x1000-000000-80-0-0.jpg"};
const NOPIC = new Set([104, 113, 160, 165, 173, 19, 203, 21, 28, 29, 30, 31, 32, 33, 34, 348, 36, 37, 376, 378, 38, 399, 40, 408, 42, 422, 43, 431, 439, 44, 451, 453, 457, 46, 467, 47, 473, 474, 48, 50, 51, 512, 521, 53, 532, 534, 54, 540, 55, 557, 56, 575, 577, 58, 594, 595, 599, 60, 600, 601, 602, 603, 604, 606, 607, 608, 61, 610, 611, 612, 614, 615, 616, 617, 618, 619, 62, 620, 621, 622, 623, 625, 626, 627, 628, 629, 63, 630, 631, 632, 633, 634, 635, 636, 637, 638, 639, 64, 640, 641, 642, 644, 645, 646, 647, 65, 650, 651, 652, 653, 654, 655, 656, 657, 658, 659, 66, 660, 661, 662, 663, 664, 665, 666, 668, 669, 67, 670, 671, 672, 673, 677, 678, 679, 68, 680, 681, 682, 688, 69, 690, 70, 71, 713, 72, 721, 723, 724, 725, 726, 728, 73, 730, 732, 733, 735, 736, 737, 738, 739, 74, 740, 741, 742, 743, 744, 745, 746, 747, 748, 749, 75, 750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 76, 760, 761, 762, 763, 764, 765, 766, 77, 770, 771, 772, 773, 776, 779, 782, 783, 784, 785, 787, 788, 793, 796, 797, 798, 799, 800, 802, 803, 804, 805, 807, 808, 810, 811, 812, 813, 814, 816, 818, 819, 820, 821, 826, 827, 828, 830, 832, 833, 834, 835, 837, 839, 840, 841, 842, 844, 849, 850, 851, 875, 924, 928, 931, 934, 939, 940, 941, 942, 943, 944, 945, 946, 947, 948, 949, 950, 951, 952, 953, 954, 955, 956, 957, 958, 959, 960, 961, 962, 963, 964, 965, 966, 967, 968, 969, 970, 971, 972, 973, 974, 975, 976, 977]);

let S = {r:{}, saved:[], adj:{}, sig:{}, img:{}, extra:[], keys:{}, duel:0, k:'', page:0};
try { Object.assign(S, JSON.parse(localStorage.menda2 || '{}')); } catch (e) {}
if (!KINDS.includes(S.k)) S.k = '';
if (!S.keys || typeof S.keys !== 'object') S.keys = {};
if (!Array.isArray(S.extra)) S.extra = [];
if (!S.r || typeof S.r !== 'object') S.r = {};
if (!Array.isArray(S.saved)) S.saved = [];
if (!S.img || typeof S.img !== 'object') S.img = {};
/* v2: las portadas se emparejan por titulo exacto; se tiran las guardadas antes. */
if (!S.v || S.v < 3) { S.img = {}; S.v = 3; try { save(); } catch (e) {} }

const save = () => { try { localStorage.menda2 = JSON.stringify(S); } catch (e) {} };
const esc = s => String(s == null ? '' : s).replace(/[&<>"'`]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[c]));
const all = () => C.concat(S.extra);
const get = id => all().find(x => x.id == id);
const ofKind = k => all().filter(x => !k || x.k === k);
const kindName = k => KIND[k] || 'Otro';

/* ---------- perfil de gusto, por tipo ---------- */
function profile(kind) {
  const p = {};
  const add = (g, w) => { if (typeof g === 'string' && g) p[g] = (p[g] || 0) + w; };
  for (const g in S.adj) add(g, +S.adj[g] || 0);
  const sig = (name, kinds) => {
    if (kind && !kinds.includes(kind)) return;
    const s = S.sig[name];
    if (!s || typeof s !== 'object') return;
    for (const g in s) add(g, +s[g] || 0);
  };
  sig('Spotify', ['M']);
  sig('YouTube', ['F','S','D']);
  for (const id in S.r) {
    const x = get(id);
    if (!x || (kind && x.k !== kind)) continue;
    const w = (W[S.r[id]] || 0) * (x.id >= 1000 ? 0.3 : 1);
    x.g.forEach(g => add(g, w));
  }
  return p;
}
const score = (x, p) => x.g.reduce((s, g) => s + (p[g] || 0), 0) / Math.sqrt(x.g.length || 1);
const ranked = (kind, p) => ofKind(kind).filter(x => !(x.id in S.r)).sort((a, b) => score(b, p) - score(a, p));
const why = (x, p) => {
  const t = x.g.filter(g => p[g] > 0).sort((a, b) => p[b] - p[a]).slice(0, 2);
  return t.length ? 'Porque tiras hacia ' + esc(t.join(' y ')) + '.' : 'Un punto de partida: aún no sé si va contigo.';
};

/* ---------- portadas (con caché y sin inundar las APIs) ---------- */
const J = async (u, o) => {
  const r = await fetch(u, o);
  if (!r.ok) throw Error(r.status);
  return r.json();
};
const E = encodeURIComponent;
const noCover = new Set();
const queue = [];
let inflight = 0;

const normT = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const simT = (a, b) => {
  const A = new Set(normT(a).split(' ').filter(Boolean)), B = new Set(normT(b).split(' ').filter(Boolean));
  if (!A.size || !B.size) return 0;
  let n = 0; A.forEach(w => { if (B.has(w)) n++; });
  return n / B.size;
};
const sameTitle = (a, b) => {
  const A = normT(a), B = normT(b);
  return !!A && (A === B || A.startsWith(B) || B.startsWith(A));
};

/* Portada solo si el título (y el año, cuando la fuente lo da) coincide.
   Si no hay certeza, se devuelve null y la tarjeta se queda con su título. */
const artUrl = x => (x.id < C.length ? (COVERS[x.id] || null) : (S.img[x.id] || null));

async function cover(x) {
  if (x.id < C.length) return COVERS[x.id] || null;
  const t = x.t;
  if (x.k === 'B') {
    const d = await J('https://openlibrary.org/search.json?title=' + E(t) + '&limit=8&fields=title,cover_i,first_publish_year');
    const hit = (d.docs || []).find(o => {
      if (!o.cover_i) return false;
      if (!sameTitle(o.title, t)) return false;
      return !o.first_publish_year || Math.abs(o.first_publish_year - x.y) <= 1;
    });
    return hit ? 'https://covers.openlibrary.org/b/id/' + E(String(hit.cover_i)) + '-L.jpg' : null;
  }
  if (x.k === 'S') {
    const d = await J('https://api.tvmaze.com/singlesearch/shows?q=' + E(t));
    if (!d || !d.image || !d.image.original) return null;
    return sameTitle(d.name, t) ? d.image.original : null;
  }
  if (x.k === 'M' || x.k === 'P') {
    const d = await J('https://itunes.apple.com/search?term=' + E(t) + '&limit=5&entity=' + (x.k === 'M' ? 'album' : 'podcast'));
    const hit = (d.results || []).find(o => {
      if (!o.artworkUrl100) return false;
      const nm = o.collectionName || o.trackName || '';
      if (!sameTitle(nm, t) && simT(nm, t) < 0.6) return false;
      if (x.k === 'M' && o.artistName && normT(t).indexOf(normT(o.artistName)) < 0) return false;
      return true;
    });
    return hit ? String(hit.artworkUrl100).replace('100x100', '600x600') : null;
  }
  const d = await J('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=3&gsrsearch=' + E(t + ' ' + x.y + ' film') + '&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilicense=any');
  const pages = Object.values((d.query && d.query.pages) || {});
  const hit = pages.find(p => {
    if (!p.thumbnail || !p.thumbnail.source) return false;
    const m = String(p.title || '').match(/^(.*?)\s*\(([^)]*)\)\s*$/);
    const base = m ? m[1] : p.title;
    const paren = m ? m[2] : '';
    if (normT(base) !== normT(t)) return false;
    if (paren && !/\b(1[89]\d\d|20\d\d)\b|film|pel[ií]cula/i.test(paren)) return false;
    const file = decodeURIComponent(String(p.thumbnail.source).split('/').pop()).toLowerCase().replace(/[^a-z0-9]+/g, ' ');
    const words = normT(t).split(' ').filter(w => w.length > 3);
    return words.some(w => file.indexOf(w) >= 0);
  });
  return hit ? hit.thumbnail.source : null;
}

const imgTag = (u, x) => '<img src="' + esc(u) + '" alt="' + esc(x.t) + '" loading="lazy" decoding="async">';

function paint(id, url) {
  const x = get(id);
  if (!x) return;
  document.querySelectorAll('[data-c="' + Number(id) + '"]').forEach(el => {
    el.style.background = 'none';
    el.innerHTML = imgTag(url, x);
  });
}
const tries = {};
function pump() {
  while (inflight < 2 && queue.length) {
    const id = queue.shift();
    if (Number(id) < C.length || S.img[id] || noCover.has(id)) continue;
    inflight++;
    const x = get(id);
    Promise.resolve(x ? cover(x) : null).then(u => {
      if (u) { S.img[id] = u; save(); paint(id, u); }
      else { noCover.add(id); }
    }).catch(() => {
      tries[id] = (tries[id] || 0) + 1;
      if (tries[id] < 3) queue.push(id);
      else noCover.add(id);
    }).then(() => {
      inflight--;
      setTimeout(pump, 250);
    });
  }
}
function observeCovers() {
  const els = document.querySelectorAll('.art[data-c]');
  if (!('IntersectionObserver' in window)) { els.forEach(el => { queue.push(el.dataset.c); }); pump(); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      queue.push(e.target.dataset.c);
    });
    pump();
  }, {rootMargin: '400px'});
  els.forEach(el => io.observe(el));
}

/* ---------- piezas de interfaz ---------- */
const art = x => {
  const u = artUrl(x);
  return '<div class="art' + (x.k === 'M' || x.k === 'P' ? ' sq' : '') + '" data-c="' + Number(x.id) + '" style="background:linear-gradient(165deg,' + COL[x.id % 5] + ',#111118)">' + (u ? imgTag(u, x) : esc(x.t)) + '</div>';
};
/* el marco toma la forma de la foto: nada de recortar la imagen para llenar el hueco */
function fitArts() {
  document.querySelectorAll('.art img').forEach(img => {
    const apply = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      if (!w || !h) return;
      const box = img.parentElement;
      if (!box) return;
      box.style.aspectRatio = (w / h);
      box.style.minHeight = '0';
      img.style.objectFit = 'contain';
      img.style.background = '#111118';
    };
    if (img.complete && img.naturalWidth) apply();
    else img.addEventListener('load', apply, {once: true});
  });
}
const ACTIONS = [['love','Me encanta'],['like','Me gusta'],['no','No me interesa'],['seen','Ya lo conozco'],['hide','Menos así'],['save','']];
const card = (x, p) => '<article>' + art(x) + '<div class="info"><span class="tag">' + esc(kindName(x.k)) + '</span><b>' + esc(x.t) + '</b><br><small>' + (x.a ? esc(x.a) + ' · ' : '') + x.y + '</small><p>' + why(x, p) + '</p><div class="acts">' +
  ACTIONS.map(([a, n]) => '<button data-a="' + a + '" data-id="' + Number(x.id) + '" aria-pressed="' + (a === 'save' ? S.saved.includes(x.id) : S.r[x.id] === a) + '">' + (a === 'save' ? (S.saved.includes(x.id) ? 'Quitar' : 'Guardar') : n) + '</button>').join('') +
  '</div></div></article>';
const grid = (l, p) => l.length ? '<div class="grid">' + l.map(x => card(x, p)).join('') + '</div>' : '<p>Aquí no hay nada todavía.</p>';
const chips = () => '<div class="chips"><button data-k="" aria-pressed="' + (S.k === '') + '">Todo</button>' +
  KINDS.map(k => '<button data-k="' + k + '" aria-pressed="' + (S.k === k) + '">' + KIND[k] + '</button>').join('') + '</div>';
const field = (k, n) => '<label class="field">' + esc(n) + '<br><input type="password" autocomplete="off" spellcheck="false" data-key="' + k + '" value="' + esc(S.keys[k] || '') + '"></label>';

/* ---------- duelo: siempre dentro del mismo tipo ---------- */
function duelPair() {
  const kinds = S.k ? [S.k] : KINDS;
  const kind = kinds[S.duel % kinds.length];
  const pool = all().filter(x => x.k === kind && !(x.id in S.r));
  if (pool.length < 2) return null;
  const n = pool.length;
  const a = pool[(S.duel * 7) % n];
  let b = pool[(S.duel * 13 + 3) % n];
  if (b.id === a.id) b = pool[(pool.indexOf(a) + 1) % n];
  return b.id === a.id ? null : [a, b];
}

/* ---------- vistas ---------- */
function render() {
  const p = profile(S.k);
  const nav = document.getElementById('nav');
  nav.innerHTML = ['Inicio','Explorar','Mi gusto','Guardados','Conexiones'].map(v =>
    '<button data-v="' + v + '" aria-pressed="' + (v === view) + '">' + v + '</button>').join('');
  let h = '';

  if (view === 'Inicio') {
    const d = duelPair();
    let body = '';
    if (S.k) body = '<h2>Para ti</h2>' + grid(ranked(S.k, p).slice(0, 12), p);
    else body = KINDS.map(k => {
      const l = ranked(k, p).slice(0, 4);
      return l.length ? '<h2>' + KIND[k] + '</h2><div class="grid">' + l.map(x => card(x, p)).join('') + '</div>' : '';
    }).join('');
    const surprisePool = ofKind(S.k);
    const sx = surprisePool[spin % (surprisePool.length || 1)];
    h = '<h1>Descubre lo próximo que te va a encantar.</h1>' + chips() +
      (d ? '<h2>¿Cuál te llama más?</h2><div class="duel">' + d.map(x => {
        const on = pick === x.id;
        return '<button data-duel="' + Number(x.id) + '" class="' + (on ? 'sel' : (pick != null ? 'dim' : '')) + '">' + art(x) +
          '<span class="cap">' + esc(x.t) + '</span>' +
          (on ? '<span class="confirm"><span class="cf ok" data-ok="1" role="button" aria-label="Confirmar">✓</span><span class="cf no" data-no="1" role="button" aria-label="Deshacer">✗</span></span>' : '') +
          '</button>';
      }).join('') + '</div>' + (pick == null ? '<p><button data-duel="no">Ninguno</button></p>' : '') : '') +
      body +
      '<h2>Sorpréndeme</h2><p><button data-spin>Otra</button></p>' + grid(sx ? [sx] : [], p);
  }

  if (view === 'Explorar') {
    const w = q.toLowerCase();
    const list = ranked(S.k, p).filter(x => (x.t + ' ' + kindName(x.k) + ' ' + x.g.join(' ')).toLowerCase().includes(w));
    const show = list.slice(0, (S.page + 1) * PAGE);
    h = '<h2>Explorar</h2>' + chips() +
      '<input id="q" placeholder="Título, tipo o tema" value="' + esc(q) + '"><p>Pulsa Intro para buscar. ' + list.length + ' resultados.</p>' +
      grid(show, p) + (show.length < list.length ? '<p><button data-more>Ver más</button></p>' : '');
  }

  if (view === 'Mi gusto') {
    const t = Object.entries(p).filter(a => a[1]).sort((a, b) => b[1] - a[1]);
    h = '<h2>Tu gusto, hasta ahora</h2>' + chips() +
      '<p>' + (S.k ? 'Solo lo que has valorado en ' + esc(kindName(S.k).toLowerCase()) + '.' : 'Sumando todos los tipos.') + '</p>' +
      (t.length ? t.map(([g, v]) => '<p><button data-adj="' + esc(g) + '" data-d="-1" aria-label="Menos">−</button> <button data-adj="' + esc(g) + '" data-d="1" aria-label="Más">+</button> ' + esc(g) + ' (' + v.toFixed(1) + ')</p>').join('') : '<p>Valora algo para empezar.</p>');
  }

  if (view === 'Guardados') {
    h = '<h2>Guardados</h2>' + chips() + grid(S.saved.map(get).filter(x => x && (!S.k || x.k === S.k)), p);
  }

  if (view === 'Conexiones') {
    h = '<h2>Conexiones</h2><p role="status">' + esc(note) + '</p>' +
      '<h2>Letterboxd</h2>' +
      '<label class="field">Tu usuario de Letterboxd<br><input id="lbu" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="tu usuario" value="' + esc(S.keys.lb || '') + '"></label>' +
      '<button data-lb>Importar Letterboxd</button>' +
      '<p class="hint">O sube el ratings.csv de tu <a href="https://letterboxd.com/settings/data/" target="_blank" rel="noopener noreferrer">exportación</a>.</p>' +
      '<input type="file" id="csv" accept=".csv,text/csv">' +
      '<h2>Spotify</h2>' +
      '<label class="field">Enlace de una playlist pública (tu Top del año sirve)<br><input id="spu" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="https://open.spotify.com/playlist/…" value="' + esc(S.keys.spl || '') + '"></label>' +
      '<button data-sp>Importar Spotify</button>' +
      '<h2>YouTube</h2>' +
      '<label class="field">Enlace de tu canal o de una playlist pública<br><input id="ytu" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="https://www.youtube.com/@tuusuario" value="' + esc(S.keys.ytl || '') + '"></label>' +
      '<button data-yt>Importar YouTube</button>' +
      '<h2>Tus datos</h2><button data-off>Borrar lo importado</button>';
  }

  document.getElementById('view').innerHTML = h;
  observeCovers();
  fitArts();
}

/* ---------- importadores ---------- */
const FILM_TABLE = [[/indie|alternative|sad|emo|shoegaze/,'melancolía'],[/hip hop|rap|punk|polít|politi|news|noticias/,'política'],[/jazz|classical|ambient|lofi|relax/,'calma'],[/flamenco|folk|tradici/,'tradición'],[/psych|space|science|ciencia/,'asombro'],[/experimental|art /,'poco convencional'],[/electro|techno|tech|tecnolog/,'tecnología'],[/comedy|comedia|humor/,'humor negro'],[/crime|crimen|misterio/,'crimen'],[/document|investig|history|historia/,'investigación'],[/philosoph|filosof/,'filosofía']];

const MUSIC_TABLE = [[/hip-hop|hip hop|rap\b|trap|drill/,'clase social'],[/latin|reggaeton|urbano|bachata|salsa|cumbia/,'arte'],[/flamenco|rumba/,'tradición'],[/alternative|indie|shoegaze|emo\b/,'melancolía'],[/rock|metal|punk/,'arte'],[/electronic|dance|techno|house|edm|ambient/,'tecnología'],[/jazz|blues|soul|funk/,'calma'],[/classical|orchestral|opera/,'calma'],[/folk|country|singer|songwriter|acoustic/,'tradición'],[/pop\b|pop /,'intimidad'],[/r&b|rnb/,'intimidad'],[/soundtrack|score/,'arte']];
const tagsFrom = (texts, table, def) => {
  const blob = texts.join(' ').toLowerCase(); const out = [];
  for (const [r, g] of table) if (r.test(blob) && !out.includes(g)) out.push(g);
  if (!out.length) def.forEach(g => out.push(g));
  return out.slice(0, 4);
};
const norm = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

function signal(name, texts) {
  const s = {};
  texts.slice(0, 500).forEach(t => {
    const low = String(t == null ? '' : t).toLowerCase();
    MAP.forEach(([r, g]) => { if (r.test(low)) s[g] = (s[g] || 0) + 1; });
  });
  const m = Math.max(1, ...Object.values(s));
  for (const g in s) s[g] = +(3 * s[g] / m).toFixed(1);
  S.sig[name] = s;
  note = name + ': ' + Math.min(texts.length, 500) + ' elementos leídos, ' + Object.keys(s).length + ' temas detectados.';
  view = 'Conexiones'; save(); render();
}

/* ---------- leer fuera de casa: sin pedirle a nadie que cree una app ---------- */
const PROXIES = [
  u => 'https://api.allorigins.win/raw?url=' + E(u),
  u => 'https://api.codetabs.com/v1/proxy?quest=' + E(u),
  u => 'https://proxy.corsfix.com/?' + u,
  u => 'https://cors.eu.org/' + u
];
const wait = ms => new Promise(r => setTimeout(r, ms));
async function once(url, ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  try { return await fetch(url, {signal: c.signal}); }
  finally { clearTimeout(t); }
}
async function fetchText(url, allowHtml) {
  for (let round = 0; round < 2; round++) {
    for (const p of PROXIES) {
      try {
        const r = await once(p(url), round === 0 ? 30000 : 15000);
        if (!r.ok) continue;
        const t = await r.text();
        if (t && t.length > 120 && (allowHtml || !/^\s*<(!doctype|html)/i.test(t))) return t;
      } catch (e) {}
      await wait(400);
    }
    await wait(900);
  }
  throw Error('no he podido llegar');
}
function progress(msg) {
  note = msg; const st = document.querySelector('[role=status]'); if (st) st.textContent = msg;
}
/* elige la valoracion a partir de la nota (0,5 a 5) */
const ratingOf = r => r >= 4.5 ? 'love' : r >= 3.5 ? 'like' : r >= 2.5 ? 'seen' : 'no';

async function importLetterboxd(user) {
  const u = String(user || '').trim().replace(/^@/, '').replace(/\/+$/, '').split('/').pop();
  if (!u) return fail('Escribe tu usuario de Letterboxd.');
  S.keys.lb = u; save();
  progress('Leyendo Letterboxd…');
  const feeds = ['/rss/', '/films/rss/', '/films/diary/rss/'];
  let items = [];
  let ok = false;
  for (const f of feeds) {
    try {
      const txt = await fetchText('https://letterboxd.com/' + encodeURIComponent(u) + f);
      const doc = new DOMParser().parseFromString(txt, 'text/xml');
      const got = Array.from(doc.getElementsByTagName('item'));
      if (got.length) { ok = true; items = items.concat(got); }
    } catch (e) {}
    if (items.length >= 60) break;
  }
  if (!ok) return fail('No he podido leer Letterboxd para «' + u + '». Revisa el usuario o sube tu ratings.csv.');
  const seenIds = new Set();
  items = items.filter(it => { const g = it.getElementsByTagName('guid')[0]; const k = g ? g.textContent : Math.random(); if (seenIds.has(k)) return false; seenIds.add(k); return true; });
  let done = 0, seen = 0;
  const miss = [];
  for (const it of items) {
    const pick = tag => {
      const n = it.getElementsByTagNameNS('*', tag)[0];
      return n ? n.textContent.trim() : '';
    };
    const title = pick('filmTitle'), year = parseInt(pick('filmYear'), 10);
    const r = parseFloat(pick('memberRating')), like = pick('memberLike') === 'Yes';
    if (!title) continue;
    seen++;
    const x = all().find(m => m.k === 'F' && norm(m.t) === norm(title) && (!year || m.y === year));
    if (!x) { miss.push(title); continue; }
    S.r[x.id] = like ? 'love' : (isFinite(r) ? ratingOf(r) : 'like');
    done++;
  }
  S.sig.Letterboxd = {intimidad: 1, identidad: 1};
  save();
  note = 'Letterboxd (' + u + '): ' + seen + ' películas leídas, ' + done + ' valoradas en el catálogo' +
    (miss.length ? '. ' + miss.length + ' no están en el catálogo todavía (p. ej. ' + miss.slice(0, 3).join(', ') + ').' : '.');
  view = 'Conexiones'; render();
}

async function importSpotify(link) {
  const m = String(link || '').match(/(?:playlist|album|track)[\/:]([A-Za-z0-9]{16,})/);
  if (!m) return fail('Pega el enlace de una playlist pública de Spotify.');
  S.keys.spl = link; save();
  progress('Leyendo la playlist…');
  let html;
  try { html = await fetchText('https://open.spotify.com/embed/playlist/' + m[1], true); }
  catch (e) { return fail('No he podido abrir esa playlist. Comprueba que es pública.'); }
  const nd = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  let list = [];
  if (nd) {
    try {
      const data = JSON.parse(nd[1]);
      const ent = data.props.pageProps.state.data.entity;
      list = (ent.trackList || []).map(t => ({title: t.title, artists: String(t.subtitle || '').split(',').map(x => x.trim()).filter(Boolean)}));
    } catch (e) {}
  }
  if (!list.length) {
    const re = /"title":"([^"]{2,80})","subtitle":"([^"]{2,80})"/g;
    let mm; while ((mm = re.exec(html))) list.push({title: mm[1], artists: mm[2].split(',').map(x => x.trim())});
  }
  if (!list.length) return fail('Esa playlist no tiene canciones que pueda leer.');
  const artists = [...new Set(list.flatMap(t => t.artists))].slice(0, 40);
  progress('Playlist leída: ' + list.length + ' canciones, ' + artists.length + ' artistas. Buscando su estilo…');
  const counts = {};
  for (const a of artists) {
    try {
      const d = await J('https://itunes.apple.com/search?term=' + E(a) + '&entity=musicArtist&limit=1');
      const g = d.results && d.results[0] && d.results[0].primaryGenreName;
      if (g) { const tags = tagsFrom([g], MUSIC_TABLE, []); tags.forEach(t => counts[t] = (counts[t] || 0) + 1); }
    } catch (e) {}
    await wait(180);
  }
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  S.sig.Spotify = {};
  const mx = Math.max(1, ...top.map(t => t[1]));
  top.forEach(([g, n]) => { S.sig.Spotify[g] = +(3 * n / mx).toFixed(1); });
  save();
  note = 'Spotify: ' + list.length + ' canciones, ' + artists.length + ' artistas. Estilos que más pesan: ' +
    (top.length ? top.slice(0, 4).map(t => esc(t[0])).join(', ') : 'sin datos') + '.';
  view = 'Conexiones'; render();
}

async function importYouTube(link) {
  const raw = String(link || '').trim();
  let feed = '';
  const pl = raw.match(/[?&]list=([A-Za-z0-9_-]{10,})/);
  const ch = raw.match(/channel\/(UC[A-Za-z0-9_-]{10,})/);
  const handle = raw.match(/@([A-Za-z0-9._-]{2,})/);
  if (pl) feed = 'https://www.youtube.com/feeds/videos.xml?playlist_id=' + pl[1];
  else if (ch) feed = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + ch[1];
  else if (handle) {
    try {
      const page = await fetchText('https://www.youtube.com/@' + handle[1], true);
      const id = page.match(/"(?:externalId|channelId|browseId)":"(UC[A-Za-z0-9_-]{22})"/) || page.match(/(UC[A-Za-z0-9_-]{22})/);
      if (id) feed = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + id[1];
    } catch (e) {}
  }
  if (!feed) return fail('No he podido resolver ese canal. Pega el enlace de una playlist publica o el del canal con /channel/UC...');
  S.keys.ytl = raw; save();
  progress('Leyendo YouTube…');
  let txt;
  try { txt = await fetchText(feed); }
  catch (e) { return fail('No he podido leer ese canal o playlist. Comprueba que es público.'); }
  const doc = new DOMParser().parseFromString(txt, 'text/xml');
  const titles = Array.from(doc.getElementsByTagName('title')).map(t => t.textContent).filter(Boolean).slice(1);
  if (!titles.length) return fail('Ese canal no tiene vídeos públicos que pueda leer.');
  const counts = {};
  titles.forEach(t => tagsFrom([t], FILM_TABLE, []).forEach(g => counts[g] = (counts[g] || 0) + 1));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  S.sig.YouTube = {};
  const mx = Math.max(1, ...top.map(t => t[1]));
  top.forEach(([g, n]) => { S.sig.YouTube[g] = +(3 * n / mx).toFixed(1); });
  save();
  note = 'YouTube: ' + titles.length + ' vídeos leídos. Temas que más pesan: ' +
    (top.length ? top.map(t => esc(t[0])).join(', ') : 'sin datos') + '.';
  view = 'Conexiones'; render();
}

function fail(m) { note = String(m); view = 'Conexiones'; render(); }

/* ---------- CSV de Letterboxd: validado antes de tocar nada ---------- */
const GEN = {28:'tensión',53:'tensión',35:'humor negro',80:'crimen',99:'investigación',18:'intimidad',10751:'familia',14:'fantasía',12:'asombro',878:'tecnología',9648:'misterio',36:'tradición',10749:'intimidad',10752:'política',27:'tensión'};
const MAX_BYTES = 2 * 1024 * 1024, MAX_ROWS = 5000, MAX_TMDB = 120;

function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
    if (rows.length > MAX_ROWS + 1) throw Error('Demasiadas filas');
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const clean = s => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 200);

async function letterboxd(file) {
  if (!file) return;
  if (file.size > MAX_BYTES) return fail('Ese archivo es demasiado grande para un ratings.csv.');
  let rows;
  try { rows = parseCSV(await file.text()); }
  catch (e) { return fail('No he podido leer el archivo: ' + e.message + '.'); }
  if (!rows.length) return fail('El archivo está vacío.');
  const hd = rows.shift().map(h => h.trim());
  const [n, y, r] = ['Name','Year','Rating'].map(k => hd.indexOf(k));
  if (n < 0 || y < 0 || r < 0) return fail('Ese archivo no es ratings.csv (faltan Name, Year o Rating).');
  const list = rows.filter(c => c.length > r).slice(-300);
  const thisYear = new Date().getFullYear();
  let done = 0, lookups = 0;
  for (const [i, c] of list.entries()) {
    const name = clean(c[n]), year = parseInt(clean(c[y]), 10), rating = parseFloat(clean(c[r]));
    if (!name || !(year >= 1880 && year <= thisYear + 2) || !isFinite(rating)) continue;
    let x = all().find(m => m.t.toLowerCase() === name.toLowerCase() && m.y === year);
    if (!x && S.keys.tmdb && lookups < MAX_TMDB) {
      lookups++;
      try {
        const m = (await J('https://api.themoviedb.org/3/search/movie?api_key=' + E(S.keys.tmdb) + '&query=' + E(name) + '&year=' + year)).results[0];
        if (m && Array.isArray(m.genre_ids)) {
          const tags = [...new Set(m.genre_ids.map(g => GEN[g]).filter(Boolean))];
          if (tags.length) {
            x = {id: 1000 + S.extra.length, k: 'F', t: name, y: year, g: tags};
            S.extra.push(x);
            if (m.poster_path) S.img[x.id] = 'https://image.tmdb.org/t/p/w500' + m.poster_path;
          }
        }
      } catch (e) { return fail('TMDB no responde o la clave no es válida.'); }
    }
    if (x) { S.r[x.id] = rating >= 4.5 ? 'love' : rating >= 3.5 ? 'like' : rating >= 2.5 ? 'seen' : 'no'; done++; }
    if (i % 10 === 0) {
      const st = document.querySelector('[role=status]');
      if (st) st.textContent = 'Importando ' + (i + 1) + ' de ' + list.length + '…';
    }
  }
  save(); fail('Letterboxd: ' + done + ' películas importadas de ' + list.length + '.');
}

/* ---------- eventos ---------- */
let view = 'Inicio', note = '', q = '', spin = 0, pick = null;

document.addEventListener('click', e => {
  const cf = e.target.closest('.cf');
  if (cf) {
    if (cf.dataset.ok && pick != null) { S.r[pick] = 'like'; S.duel++; }
    pick = null; save(); render(); return;
  }
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('lb' in d) { const v = (document.getElementById('lbu') || {}).value || S.keys.lb; return importLetterboxd(v); }
  if ('sp' in d) { const v = (document.getElementById('spu') || {}).value || S.keys.spl; return importSpotify(v); }
  if ('yt' in d) { const v = (document.getElementById('ytu') || {}).value || S.keys.ytl; return importYouTube(v); }
  if ('v' in d) { view = d.v; S.page = 0; }
  if ('k' in d) { S.k = d.k; S.page = 0; }
  if ('more' in d) S.page = (S.page || 0) + 1;
  if ('spin' in d) spin++;
  if (d.a) {
    const id = +d.id;
    if (d.a === 'save') S.saved = S.saved.includes(id) ? S.saved.filter(i => i != id) : S.saved.concat(id);
    else if (S.r[id] === d.a) delete S.r[id];
    else S.r[id] = d.a;
  }
  if (d.duel) {
    if (d.duel === 'no') { S.duel++; pick = null; }
    else pick = (+d.duel === pick) ? pick : +d.duel;
  }
  if (d.adj) S.adj[d.adj] = (+S.adj[d.adj] || 0) + (+d.d);
  if ('off' in d) {
    if (b.textContent !== 'Pulsa otra vez') return (b.textContent = 'Pulsa otra vez');
    S = {...S, r:{}, sig:{}, extra:[], saved:[], adj:{}, img:{}, duel:0};
    noCover.clear(); note = 'Datos borrados.';
  }
  save(); render();
});

document.addEventListener('input', e => {
  const k = e.target.dataset.key;
  if (k) { S.keys[k] = e.target.value.trim(); save(); }
});

document.addEventListener('change', e => {
  if (e.target.id === 'csv' && e.target.files && e.target.files[0]) letterboxd(e.target.files[0]);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'q') { q = e.target.value; S.page = 0; render(); }
});

render();
spotifyBack();
