import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ChatBot from '../components/Chatbot'
import HoverExpandTimeline from '../components/HoverExpandTimeline'
import AiraQuizNudge from '../components/AiraQuizNudge'
import useQuizNudge from '../hooks/useQuizNudge'

const GAZETTEER = { label: 'Imperial Gazetteer of India: Mysore and Coorg (1908)', url: 'https://archive.org/details/in.ernet.dli.2015.280281' }
const EB1911 = { label: '1911 Encyclopædia Britannica — Mysore (state)', url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Mysore_(state)' }
const WIKI_KINGDOM = { label: 'Wikipedia — Kingdom of Mysore', url: 'https://en.wikipedia.org/wiki/Kingdom_of_Mysore' }

const WodeyarTimeline = () => {
  const navigate = useNavigate()

  const events = [
    {
      id: 'wod-1',
      year: '1399 CE',
      title: 'The Founding Tradition',
      subtitle: 'Yaduraya takes the title Wodeyar',
      fullText: "According to the dynasty's own tradition, two brothers, Yaduraya (also called Vijaya) and Krishnaraya, came to Mysore in 1399. Yaduraya married the daughter of the local chief and took the title 'Wodeyar', from the Kannada odeya, meaning 'lord', which the family has kept ever since. Historians treat the story as legend: the family is first clearly mentioned in 16th-century Kannada literature, and its earliest surviving inscription dates from 1551. The goddess Chamundeshwari of the Chamundi Hills above Mysore is the family deity.",
      category: 'Origins',
      highlights: [
        "Dynastic tradition dates the founding to 1399",
        "Founded by the brothers Yaduraya (Vijaya) and Krishnaraya",
        "'Wodeyar' comes from the Kannada odeya, 'lord'",
        "Earliest surviving Wodeyar inscription dates from 1551",
        "Chamundeshwari is the family deity",
      ],
      image: '/images/wodeyar/wodeyar-1-chamundeshwari.jpg',
      imagePosition: 'center 12%',
      sources: [GAZETTEER, WIKI_KINGDOM],
    },
    {
      id: 'wod-2',
      year: '1610 CE',
      title: 'Raja Wodeyar Takes Srirangapatna',
      subtitle: 'A new capital and the first Mysore Dasara',
      fullText: "Vijayanagara's defeat at Talikota in 1565 loosened its grip on the south. In 1610 Raja Wodeyar I (r. 1578–1617) gained the island fortress of Srirangapatna on the Kaveri, ousting the ageing Vijayanagara viceroy Tirumala, who withdrew to Talakadu. Srirangapatna became the Wodeyar capital. That same year Raja Wodeyar celebrated Dasara there, beginning the Mysore Dasara that the family has observed ever since.",
      category: 'Politics',
      highlights: [
        "Raja Wodeyar I reigned 1578–1617",
        "Took Srirangapatna from the viceroy Tirumala in 1610",
        "The island fort on the Kaveri became the capital",
        "Celebrated the first Mysore Dasara there in 1610",
        "The Dasara tradition has continued ever since",
      ],
      image: '/images/wodeyar/wodeyar-2-srirangapatna.jpg',
      sources: [GAZETTEER, EB1911, { label: 'Mysuru Dasara — About', url: 'https://mysoredasara.gov.in/about' }],
    },
    {
      id: 'wod-3',
      year: '1638 CE',
      title: 'Kanthirava Narasaraja I',
      subtitle: 'Defender of Srirangapatna',
      fullText: "Kanthirava Narasaraja I (r. 1638–1659) had to defend Srirangapatna against a Bijapur army soon after taking the throne in 1638, and drove it off. He went on to enlarge the kingdom, taking Satyamangalam in the south and Piriyapatna in the west, and strengthened the capital's fortifications. He was also the first Wodeyar to set up a mint: its gold coins, named Kanthiraya after him, remained Mysore's currency for more than a century.",
      category: 'Military & Economy',
      highlights: [
        "Reigned 1638–1659",
        "Drove a Bijapur army back from Srirangapatna",
        "Took Satyamangalam and Piriyapatna",
        "Founded the first Wodeyar mint",
        "Kanthiraya gold coins stayed in use for over a century",
      ],
      image: '/images/wodeyar/wodeyar-3-kanthirava.jpg',
      imagePosition: 'center 42%',
      sources: [GAZETTEER, { label: 'Deccan Herald — The numismatic legacy of the Mysore Wodeyars', url: 'https://www.deccanherald.com/india/karnataka/the-numismatic-legacy-of-the-mysore-wodeyars-3463979' }],
    },
    {
      id: 'wod-4',
      year: '1700 CE',
      title: "Chikka Devaraja's Reforms",
      subtitle: 'Bangalore, Aurangzeb and eighteen departments',
      fullText: "Chikka Devaraja, who ruled until his death in 1704, made Mysore one of the most powerful kingdoms in southern India. He set up the kingdom's first regular postal system and raised revenue through many small new taxes; when peasants protested, encouraged by Jangama priests, he crushed the protest with a massacre of the priests. In 1687 he obtained Bangalore for three lakh rupees through the Mughal general Kasim Khan, and he cultivated an alliance with Aurangzeb. An embassy to the emperor returned in 1700 with the title 'Jug Deo Raj' and permission to sit on an ivory throne, after which he reorganised the government into eighteen departments modelled on the Mughal court.",
      category: 'Administration',
      highlights: [
        "Ruled until his death in 1704",
        "Set up Mysore's first regular postal system",
        "Obtained Bangalore in 1687 for three lakh rupees",
        "Given the title 'Jug Deo Raj' by Aurangzeb in 1700",
        "Reorganised the government into 18 departments",
      ],
      image: '/images/wodeyar/wodeyar-4-chikka-devaraja.jpg',
      imagePosition: 'center 32%',
      sources: [GAZETTEER, EB1911, WIKI_KINGDOM],
    },
    {
      id: 'wod-5',
      year: '1761 CE',
      title: 'Hyder Ali Takes Control',
      subtitle: 'The Wodeyars become figureheads',
      fullText: "In the decades after Chikka Devaraja, real power drifted from the throne to the kingdom's ministers, Devaraja and Nanjaraja of Kalale. Hyder Ali, a soldier who rose to command under Nanjaraja, outmanoeuvred his rivals and by 1761 had made himself the real ruler of Mysore. The reigning king, Krishnaraja Wodeyar II, was left with only his title. Hyder and his son Tipu Sultan ruled until 1799, but Hyder always kept a Wodeyar on the throne.",
      category: 'Political Change',
      highlights: [
        "Ministers from Kalale held power for decades",
        "Hyder Ali rose to command under Nanjaraja",
        "Became the real ruler of Mysore by 1761",
        "Krishnaraja Wodeyar II kept only his title",
        "A Wodeyar stayed on the throne as a figurehead",
      ],
      image: '/images/wodeyar/wodeyar-5-hyder-ali.jpg',
      imagePosition: 'center 36%',
      sources: [GAZETTEER, WIKI_KINGDOM],
    },
    {
      id: 'wod-6',
      year: '1799 CE',
      title: 'The Wodeyars Restored',
      subtitle: "A five-year-old king after Tipu's fall",
      fullText: "Tipu Sultan was killed when British forces stormed Srirangapatna on 4 May 1799. The victors divided much of his territory among themselves and restored the rest to the Wodeyars under British protection. On 30 June 1799 the five-year-old Krishnaraja Wodeyar III was placed on the throne, with Purnaiah, who had served Hyder and Tipu, as Dewan and Colonel Barry Close as British Resident. The capital returned to Mysore, where the palace was rebuilt, and in 1805 the king held a Dasara durbar there.",
      category: 'Politics',
      highlights: [
        "Srirangapatna fell on 4 May 1799",
        "Krishnaraja Wodeyar III crowned on 30 June 1799, aged five",
        "Purnaiah became Dewan; Barry Close the Resident",
        "The capital moved back to Mysore",
        "Purnaiah ran the state until the king came of age in 1811",
      ],
      image: '/images/wodeyar/wodeyar-6-krishnaraja-iii-child.jpg',
      imagePosition: 'center 30%',
      sources: [GAZETTEER, EB1911],
    },
    {
      id: 'wod-7',
      year: '1831 CE',
      title: 'British Commission Rule',
      subtitle: 'Fifty years under British commissioners',
      fullText: "Krishnaraja Wodeyar III took charge in 1811, but the surplus Purnaiah left behind was soon spent, and in 1830 a revolt broke out in the Nagar country. Citing misrule, the British took the administration out of his hands in October 1831 and placed Mysore under commissioners, the best known being Mark Cubbon (1834–1861). The king kept his title and stayed at Mysore until his death in 1868. A poet himself, with nearly 50 works ascribed to him, he was a generous patron of poets, scholars and veena players.",
      category: 'Political Change',
      highlights: [
        "Nagar revolt broke out in 1830",
        "British took over the administration in October 1831",
        "Mark Cubbon headed the commission from 1834 to 1861",
        "The king kept his title until his death in 1868",
        "Patron of poets, scholars and veena players",
      ],
      image: '/images/wodeyar/wodeyar-7-krishnaraja-iii.jpg',
      imagePosition: 'center 20%',
      sources: [GAZETTEER, EB1911, { label: 'Deccan Herald — Portrait of a patron of arts', url: 'https://www.deccanherald.com/india/karnataka/portrait-of-a-patron-of-arts-1163182.html' }],
    },
    {
      id: 'wod-8',
      year: '1881 CE',
      title: 'The Rendition of Mysore',
      subtitle: 'Chamarajendra Wadiyar X takes charge',
      fullText: "Krishnaraja III had no son, and adopted Chamarajendra Wadiyar X from the Bettada Kote branch of the family. In 1867 the British agreed to recognise the adoption and restore Wodeyar rule. Installed as the future ruler on 23 September 1868 and educated by European tutors, Chamarajendra was handed the government on 25 March 1881 under an Instrument of Transfer, an event known as the rendition. His Dewan, C. Rangacharlu, marked the restoration by creating the Mysore Representative Assembly. The Maharaja died suddenly in Calcutta on 28 December 1894.",
      category: 'Politics',
      highlights: [
        "Adopted from the Bettada Kote branch of the family",
        "Installed as future ruler on 23 September 1868",
        "Took charge on 25 March 1881, the 'rendition'",
        "Dewan C. Rangacharlu created the Representative Assembly",
        "Died in Calcutta on 28 December 1894",
      ],
      image: '/images/wodeyar/wodeyar-8-chamarajendra-x.jpg',
      imagePosition: 'center 15%',
      sources: [GAZETTEER, EB1911],
    },
    {
      id: 'wod-9',
      year: '1897 CE',
      title: 'A New Mysore Palace',
      subtitle: 'Rebuilt after the fire of 1897',
      fullText: "In February 1897 fire badly damaged the old palace, built largely of wood, during the wedding of Princess Jayalakshammani, eldest daughter of the late Maharaja. The queen regent, Maharani Kempananjammanni Devi, then ruling for her young son Krishnaraja Wadiyar IV, commissioned the British architect Henry Irwin to design a new palace of stone, brick and iron, with as little flammable material as possible. Completed in 1912 at a cost of more than ₹41 lakh, the Amba Vilas Palace blends Islamic, Rajput and Gothic styles, and it is lit up every evening of Dasara.",
      category: 'Architecture',
      highlights: [
        "Fire badly damaged the old palace in February 1897",
        "The queen regent commissioned Henry Irwin",
        "Built of stone, brick and iron",
        "Completed in 1912 for more than ₹41 lakh",
        "Illuminated every evening of Mysore Dasara",
      ],
      image: '/images/wodeyar/wodeyar-9-palace.jpg',
      sources: [
        { label: 'Sahapedia — Mysore Palace: history, freak accidents and multiple rebuilds', url: 'https://www.sahapedia.org/mysore-palace-history-freak-accidents-and-multiple-rebuilds' },
        { label: 'Wikipedia — Mysore Palace', url: 'https://en.wikipedia.org/wiki/Mysore_Palace' },
      ],
    },
    {
      id: 'wod-10',
      year: '1902 CE',
      title: 'Nalvadi Krishnaraja Wadiyar IV',
      subtitle: "The 'Rajarshi' and modern Mysore",
      fullText: "Krishnaraja Wadiyar IV succeeded his father as a boy and was invested with full powers by the Viceroy, Lord Curzon, in 1902. His reign, which lasted until his death in 1940, is remembered as the making of modern Mysore. In 1902 power from the Kaveri falls at Sivasamudram began running the Kolar Gold Fields. With Sir M. Visvesvaraya as chief engineer and then Dewan (1912–1918), work began in 1911 on the Krishnaraja Sagara dam, named after the king, and the University of Mysore, the first university in Karnataka, was founded on 27 July 1916. Mahatma Gandhi called him 'Rajarshi', a saintly king.",
      category: 'Development',
      highlights: [
        "Invested with full powers in 1902",
        "Sivasamudram hydroelectric power reached Kolar's gold mines in 1902",
        "Krishnaraja Sagara dam begun in 1911 and completed in 1931",
        "University of Mysore founded on 27 July 1916",
        "Hailed by Mahatma Gandhi as 'Rajarshi'",
      ],
      image: '/images/wodeyar/wodeyar-10-krishnaraja-iv.jpg',
      imagePosition: 'center 52%',
      sources: [
        GAZETTEER,
        { label: 'University of Mysore', url: 'https://uni-mysore.ac.in/' },
        { label: 'Live History India — Krishnarajasagara Dam', url: 'https://www.livehistoryindia.com/story/people/krishnarajasagara-dam-a-maharaja-gift-to-his-people' },
      ],
    },
    {
      id: 'wod-11',
      year: '1947 CE',
      title: 'Joining India',
      subtitle: 'The last Maharaja and the end of royal rule',
      fullText: "Jayachamarajendra Wadiyar succeeded his uncle in 1940 and was the last ruling Maharaja of Mysore. On 9 August 1947 he signed the Instrument of Accession, joining the Indian Union. When India became a republic on 26 January 1950 he became Rajapramukh, the constitutional head, of Mysore State, and in 1956, when the Kannada-speaking regions were brought together, he became the first Governor of the enlarged state. Royal titles and privy purses were abolished in 1971, but the family still holds a private Dasara durbar in the Mysore Palace.",
      category: 'Political Change',
      highlights: [
        "Last ruling Maharaja, from 1940",
        "Signed the Instrument of Accession on 9 August 1947",
        "Rajapramukh of Mysore State from 26 January 1950",
        "First Governor of the reorganised Mysore State in 1956",
        "Royal titles and privy purses abolished in 1971",
      ],
      image: '/images/wodeyar/wodeyar-11-dasara.jpg',
      sources: [
        { label: 'Star of Mysore — Mysore State joins the Republic of India', url: 'https://starofmysore.com/mysore-state-joins-the-republic-of-india/' },
        { label: 'Constitution of India — Article 363A', url: 'https://www.constitutionofindia.net/articles/article-363a-recognition-granted-to-rulers-of-indian-states-to-cease-and-privy-purses-to-be-abolished/' },
      ],
    },
  ]

  const { showNudge, markSeen, hideNudge } = useQuizNudge(events.length)

  const parentEvent = { id: 'evt15', title: 'Wodeyars of Mysore', year: '1399–1950 CE' }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/timeline')} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold mb-8"><ArrowLeft size={20} />Back to Timeline</button>

        <div className="mb-12">
          <div className="text-primary-600 font-bold text-sm mb-2">DETAILED HISTORY</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{parentEvent.title}</h1>
          <p className="text-xl text-gray-600">Five and a half centuries of the royal family of Mysore, from Srirangapatna to the Indian Union.</p>
        </div>

        <HoverExpandTimeline events={events} onOpen={markSeen} />

        <div className="mt-16 p-8 bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl border border-primary-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">About the Wodeyars of Mysore</h3>
          <p className="text-gray-700 leading-relaxed mb-4">The Wodeyars (also spelt Wadiyar or Odeyar) ruled Mysore, by their own tradition, from 1399 until 1950. Beginning as chiefs under the Vijayanagara Empire, they won Srirangapatna in 1610 and built a kingdom that by 1704 reached across southern Karnataka and into present-day Tamil Nadu. Twice they lost real power, to Hyder Ali and Tipu Sultan from 1761 to 1799 and to British commissioners from 1831 to 1881, and twice they returned to the throne. Under Krishnaraja Wadiyar IV, Mysore gained hydroelectric power, the Krishnaraja Sagara dam and its own university, and in 1947 Jayachamarajendra Wadiyar took the state into the Indian Union. The Mysore Palace and the Dasara festival remain their best-known legacy.</p>
          <p className="text-sm text-gray-600 leading-relaxed">Where the sources disagree, as they do over the founding legend and the exact dates of some early reigns, this timeline gives only what they agree on.</p>
        </div>

        <div className="mt-8 p-6 bg-cream-50 rounded-lg border border-gray-200">
          <h4 className="font-bold text-lg mb-4">References & Further Reading</h4>
          <ul className="space-y-2">
            <li><a href="https://archive.org/details/in.ernet.dli.2015.280281" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Imperial Gazetteer of India: Mysore and Coorg (1908)</a></li>
            <li><a href="https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Mysore_(state)" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">1911 Encyclopædia Britannica - Mysore (state)</a></li>
            <li><a href="https://mysoredasara.gov.in/about" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Mysuru Dasara (Government of Karnataka) - History of Dasara</a></li>
            <li><a href="https://uni-mysore.ac.in/" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">University of Mysore</a></li>
            <li><a href="https://www.sahapedia.org/mysore-palace-history-freak-accidents-and-multiple-rebuilds" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Sahapedia - Mysore Palace: History, Freak Accidents and Multiple Rebuilds</a></li>
            <li><a href="https://www.deccanherald.com/india/karnataka/the-numismatic-legacy-of-the-mysore-wodeyars-3463979" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Deccan Herald - The Numismatic Legacy of the Mysore Wodeyars</a></li>
            <li><a href="https://www.deccanherald.com/india/karnataka/portrait-of-a-patron-of-arts-1163182.html" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Deccan Herald - Portrait of a Patron of Arts</a></li>
            <li><a href="https://www.deccanherald.com/content/278305/kr-wadiyar-visvesvaraya-remembered.html" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Deccan Herald - KR Wadiyar, Visvesvaraya Remembered</a></li>
            <li><a href="https://starofmysore.com/mysore-state-joins-the-republic-of-india/" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Star of Mysore - Mysore State Joins the Republic of India</a></li>
            <li><a href="https://www.livehistoryindia.com/story/people/krishnarajasagara-dam-a-maharaja-gift-to-his-people" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Live History India - Krishnarajasagara Dam: A Maharaja's Gift to his People</a></li>
            <li><a href="https://mandya.nic.in/en/tourist-place/krs-dam/" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Mandya District - KRS Dam</a></li>
            <li><a href="https://www.constitutionofindia.net/articles/article-363a-recognition-granted-to-rulers-of-indian-states-to-cease-and-privy-purses-to-be-abolished/" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Constitution of India - Article 363A (privy purses abolished, 1971)</a></li>
            <li><a href="https://en.wikipedia.org/wiki/Wadiyar_dynasty" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Wikipedia - Wadiyar dynasty</a></li>
            <li><a href="https://en.wikipedia.org/wiki/Kingdom_of_Mysore" target="_blank" rel="noreferrer" className="text-primary-700 underline hover:text-primary-900">Wikipedia - Kingdom of Mysore</a></li>
          </ul>
        </div>
      </div>
      <AiraQuizNudge show={showNudge} onClose={hideNudge} />
      <ChatBot />
    </div>
  )
}

export default WodeyarTimeline
