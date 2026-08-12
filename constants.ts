import { AITool, AITeammate, Assistant } from './types';
import { 
  Eye, 
  Calculator, 
  FileText, 
  Presentation, 
  Brain, 
  Target, 
  GraduationCap, 
  Lightbulb,
  Shield,
  Users,
  AlertTriangle,
  GitBranch,
  Type,
  FileCheck2,
  Bot,
  Search,
} from './components/icons';

export const CORE_TOOLS = [
    {
        id: 'input-text',
        type: 'input',
        name: 'ტექსტური ველი',
        nameEn: 'Text Input',
        description: 'სამუშაო პროცესის საწყისი წერტილი. შეიყვანეთ ტექსტი დასამუშავებლად.',
        descriptionEn: 'Starting point for a workflow. Enter text to be processed.',
        icon: Type,
        category: 'Core'
    },
    {
        id: 'output-display',
        type: 'output',
        name: 'შედეგის ჩვენება',
        nameEn: 'Output Display',
        description: 'სამუშაო პროცესის საბოლოო წერტილი. აჩვენებს მიღებულ შედეგს.',
        descriptionEn: 'Endpoint for a workflow. Displays the final received result.',
        icon: FileCheck2,
        category: 'Core'
    }
];

export const AI_TOOLS: AITool[] = [
  // Research & Analysis (20 tools)
  { id: '1', name: 'ChatGPT', nameKa: 'ჩატჯითპი', description: 'Advanced AI assistant for research and writing', descriptionKa: 'უმოწინავესი AI ასისტენტი კვლევისა და წერისთვის. საუბრის ფორმატში პასუხობს შეკითხვებზე, ეხმარება ტექსტების შექმნასა და რედაქტირებაში, მათემატიკური ამოცანების ამოხსნაში. იდეალურია ნებისმიერი საგნის შესწავლისთვის და ესეების დაწერისთვის.', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['research', 'writing', 'analysis'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://chat.openai.com' },
  { id: '2', name: 'Claude', nameKa: 'კლოდ', description: 'AI assistant specialized in analysis and reasoning', descriptionKa: 'AI ასისტენტი სპეციალიზირებული ანალიზსა და მსჯელობაში. განსაკუთრებით კარგია ლოგიკური მსჯელობისთვის, ტექსტების ღრმა ანალიზისთვის და კომპლექსური საკითხების განხილვისთვის. უზრუნველყოფს უფრო ნუანსურ და ბალანსირებულ რეაგირებას.', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['analysis', 'reasoning', 'research'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://claude.ai' },
  { id: '3', name: 'Perplexity', nameKa: 'პერპლექსითი', description: 'AI search engine with real-time data', descriptionKa: 'AI საძიებო სისტემა რეალურ დროში მონაცემებით. აერთიანებს ჩვეულებრივი საძიებო სისტემის სისწრაფეს AI-ის ინტელექტთან. ადარებს მრავალ წყაროს, იძლევა დაზუსტებულ და გადამოწმებულ ინფორმაციას ციტატებით. საუკეთესოა უახლესი ინფორმაციის მოსაძიებლად.', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['search', 'research', 'real-time'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://perplexity.ai' },
  { id: '4', name: 'Consensus', nameKa: 'კონსენსუსი', description: 'Academic paper search using AI', descriptionKa: 'აკადემიური ნაშრომების ძიება AI-ის გამოყენებით. ანალიზებს მილიონობით საერთაშორისო კვლევით ნაშრომს და იძლევა კონკრეტულ შეკითხვებზე მოკლე, მყარ პასუხებს. იდეალურია სამეცნიერო კვლევისთვის, Extended Essay-ისთვის და IB-ის Internal Assessment-ისთვის.', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['academic', 'papers', 'research'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://consensus.app' },
  { id: '5', name: 'Semantic Scholar', nameKa: 'სემანტიკური მეცნიერი', description: 'AI-powered academic search engine', descriptionKa: 'AI-ით უზრუნველყოფილი აკადემიური საძიებო სისტემა. გროვდება 200 მილიონზე მეტი სამეცნიერო ნაშრომი და იყენებს ხელოვნურ ინტელექტს რელევანტური კვლევის მოსაძებნად. აჩვენებს ნაშრომების კავშირებს, ციტირების რიცხვს და ზეგავლენას სამეცნიერო სამყაროზე.', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['academic', 'research', 'papers'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://semanticscholar.org' },
  { id: '6', name: 'Research Rabbit', nameKa: 'კვლევითი კურდღელი', description: 'Visual paper discovery and mapping', descriptionKa: 'ნაშრომების ვიზუალური აღმოჩენა და რუკა', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['papers', 'visualization', 'mapping'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://researchrabbitapp.com' },
  { id: '7', name: 'Elicit', nameKa: 'ელისითი', description: 'AI research assistant for literature reviews', descriptionKa: 'AI კვლევითი ასისტენტი ლიტერატურის მიმოხილვისთვის', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['literature', 'review', 'research'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://elicit.org' },
  { id: '8', name: 'Scite', nameKa: 'საიტი', description: 'Citation analysis with AI insights', descriptionKa: 'ციტირების ანალიზი AI შეხედულებებით', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['citations', 'analysis', 'research'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://scite.ai' },
  { id: '9', name: 'Connected Papers', nameKa: 'დაკავშირებული ნაშრომები', description: 'Visual graph of related academic papers', descriptionKa: 'დაკავშირებული აკადემიური ნაშრომების ვიზუალური გრაფიკი', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['papers', 'visualization', 'connections'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://connectedpapers.com' },
  { id: '10', name: 'Inciteful', nameKa: 'წამახალისებელი', description: 'Academic citation network analysis', descriptionKa: 'აკადემიური ციტირების ქსელის ანალიზი', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['citations', 'network', 'analysis'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://inciteful.xyz' },
  { id: '11', name: 'Sourcely', nameKa: 'წყაროზე', description: 'AI-powered source finding for research', descriptionKa: 'AI-ით უზრუნველყოფილი წყაროების მოძიება კვლევისთვის', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['sources', 'research', 'finding'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://sourcely.net' },
  { id: '12', name: 'Scholarcy', nameKa: 'სკოლარსი', description: 'AI research paper summarizer', descriptionKa: 'AI კვლევითი ნაშრომების შემაჯამებელი', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['summarization', 'papers', 'research'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://scholarcy.com' },
  { id: '13', name: 'Litmaps', nameKa: 'ლიტმაპები', description: 'Literature mapping and discovery', descriptionKa: 'ლიტერატურის რუკა და აღმოჩენა', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['literature', 'mapping', 'discovery'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://litmaps.co' },
  { id: '14', name: 'Explainpaper', nameKa: 'ნაშრომის ახსნა', description: 'AI explanations for research papers', descriptionKa: 'AI ახსნები კვლევითი ნაშრომებისთვის', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['explanation', 'papers', 'understanding'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://explainpaper.com' },
  { id: '15', name: 'SciSpace', nameKa: 'საისეისი', description: 'AI research and paper analysis platform', descriptionKa: 'AI კვლევისა და ნაშრომების ანალიზის პლატფორმა', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['research', 'analysis', 'platform'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://typeset.io' },
  { id: '16', name: 'Lateral', nameKa: 'გვერდითი', description: 'AI-powered research assistant', descriptionKa: 'AI-ით უზრუნველყოფილი კვლევითი ასისტენტი', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['research', 'assistant', 'discovery'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://lateral.io' },
  { id: '17', name: 'Iris.ai', nameKa: 'აირისი', description: 'AI research workspace', descriptionKa: 'AI კვლევითი სამუშაო გარემო', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['workspace', 'research', 'analysis'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://iris.ai' },
  { id: '18', name: 'Zeta Alpha', nameKa: 'ზეტა ალფა', description: 'AI-powered research discovery', descriptionKa: 'AI-ით უზრუნველყოფილი კვლევითი აღმოჩენა', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['discovery', 'research', 'AI'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://zetaalpha.com' },
  { id: '19', name: 'Yewno', nameKa: 'იევნო', description: 'Knowledge discovery platform', descriptionKa: 'ცოდნის აღმოჩენის პლატფორმა', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['knowledge', 'discovery', 'research'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://yewno.com' },
  { id: '20', name: 'OpenRead', nameKa: 'ღია კითხვა', description: 'AI-enhanced paper reading', descriptionKa: 'AI-ით გაუმჯობესებული ნაშრომების კითხვა', category: 'Research & Analysis', categoryKa: 'კვლევა და ანალიზი', tags: ['reading', 'papers', 'enhancement'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://openread.academy' },

  // Writing & Essays (20 tools)
  { id: '21', name: 'Grammarly', nameKa: 'გრამარლი', description: 'AI writing assistant and grammar checker', descriptionKa: 'AI წერის ასისტენტი და გრამატიკის შემმოწმებელი. ავტომატურად ამოწმებს ორთოგრაფიას, გრამატიკას, სტილს და ტონს. გთავაზობს უკეთეს ალტერნატივებს და ახსნას ყოველი შესწორებისთვის. შეგიძლია გამოიყენო ბრაუზერში, Word-ში, Gmail-ში და სხვა პლატფორმებზე.', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['grammar', 'writing', 'assistance'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://grammarly.com' },
  { id: '22', name: 'Notion AI', nameKa: 'ნოშენ AI', description: 'AI-powered note-taking and writing', descriptionKa: 'AI-ით უზრუნველყოფილი ჩანაწერებისა და წერის სისტემა. შეუძლია ტექსტის გენერირება, რედაქტირება, შეჯამება და თარგმნა. ძლიერი ორგანიზების ხელსაწყოა - შექმენი ბაზები, კალენდრები, ამოცანების სიები. საუკეთესოა ჯგუფური პროექტებისთვის და პირადი ორგანიზაციისთვის.', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['notes', 'writing', 'productivity'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://notion.so' },
  { id: '23', name: 'Jasper', nameKa: 'ჯასპერი', description: 'AI content creation platform', descriptionKa: 'AI კონტენტის შექმნის პლატფორმა მარკეტინგისა და ბიზნესისთვის. შეუძლია ბლოგ პოსტების, სოციალური მედიის კონტენტის, რეკლამების და ელ-ფოსტების შექმნა. უფრო მოწინავეა კომერციული კონტენტისთვის ვიდრე აკადემიური წერისთვის.', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['content', 'creation', 'writing'], isFree: false, isK12Recommended: false, hasGeorgianUI: false, link: 'https://jasper.ai' },
  { id: '24', name: 'Copy.ai', nameKa: 'კოპი.აი', description: 'AI copywriting and content generator', descriptionKa: 'AI კოპირაიტინგისა და კონტენტის გენერატორი. სპეციალიზებულია მარკეტინგული ტექსტების, პროდუქტის აღწერების, სოციალური მედიის პოსტების შექმნაში. აქვს 90+ შაბლონი სხვადასხვა საჭიროებისთვის. უფრო სამყაროსა და მარკეტინგს უწყობს ხელს ვიდრე აკადემიურ წერას.', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['copywriting', 'content', 'generation'], isFree: true, isK12Recommended: false, hasGeorgianUI: false, link: 'https://copy.ai' },
  { id: '25', name: 'Writesonic', nameKa: 'რაითსონიკი', description: 'AI writing assistant for various content types', descriptionKa: 'AI წერის ასისტენტი სხვადასხვა კონტენტის ტიპებისთვის. შეუძლია ბლოგების, ესეების, პროდუქტის აღწერების, რეკლამების შექმნა. აქვს ჩაშენებული SEO ოპტიმიზაცია და მრავალენოვანი მხარდაჭერა. ძალიან მრავალფეროვანი ინსტრუმენტია დაწყებითი დონიდან პროფესიონალურ იმედამდე.', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['writing', 'content', 'assistant'], isFree: true, isK12Recommended: false, hasGeorgianUI: false, link: 'https://writesonic.com' },
  { id: '26', name: 'QuillBot', nameKa: 'კვილბოტი', description: 'AI paraphrasing and writing enhancement', descriptionKa: 'AI პარაფრაზირებისა და წერის გაუმჯობესების ინსტრუმენტი. შეუძლია ტექსტის გადაფორმულება სხვადასხვა სტილში - ოფიციალური, შემოქმედებითი, მოკლე, გრძელი. ასევე მუშაობს როგორც გრამატიკის შემმოწმებელი და მარტივი თარგმანი. იდეალურია აკადემიური ნაშრომებისთვის და პლაგიატის თავიდან ასაცილებლად.', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['paraphrasing', 'enhancement', 'writing'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://quillbot.com' },
  { id: '27', name: 'Hemingway Editor', nameKa: 'ჰემინგუეის რედაქტორი', description: 'Writing clarity and readability analyzer', descriptionKa: 'წერის სიცხადისა და წასაკითხობის ანალიზატორი', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['clarity', 'readability', 'editing'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://hemingwayapp.com' },
  { id: '28', name: 'ProWritingAid', nameKa: 'პრო წერის დახმარება', description: 'Comprehensive writing analysis tool', descriptionKa: 'წერის სრული ანალიზის ინსტრუმენტი', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['analysis', 'writing', 'improvement'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://prowritingaid.com' },
  { id: '29', name: 'Wordtune', nameKa: 'ვორდტუნი', description: 'AI writing companion for rewriting', descriptionKa: 'AI წერის თანამგზავრი გადაწერისთვის', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['rewriting', 'improvement', 'AI'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://wordtune.com' },
  { id: '30', name: 'Rytr', nameKa: 'რაითრი', description: 'AI writing assistant for various formats', descriptionKa: 'AI წერის ასისტენტი სხვადასხვა ფორმატისთვის', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['writing', 'formats', 'assistant'], isFree: true, isK12Recommended: false, hasGeorgianUI: false, link: 'https://rytr.me' },
  { id: '31', name: 'Jenni AI', nameKa: 'ჯენი AI', description: 'AI writing assistant for academic writing', descriptionKa: 'AI წერის ასისტენტი აკადემიური წერისთვის', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['academic', 'writing', 'research'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://jenni.ai' },
  { id: '32', name: 'Paperpal', nameKa: 'პეიპერფალი', description: 'AI writing assistant for researchers', descriptionKa: 'AI წერის ასისტენტი მკვლევარებისთვის', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['research', 'academic', 'writing'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://paperpal.com' },
  { id: '33', name: 'Othersideai', nameKa: 'მეორე მხარე AI', description: 'AI email and document writing', descriptionKa: 'AI ელფოსტისა და დოკუმენტების წერა', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['email', 'documents', 'writing'], isFree: true, isK12Recommended: false, hasGeorgianUI: false, link: 'https://othersideai.com' },
  { id: '34', name: 'Lex', nameKa: 'ლექსი', description: 'AI-powered word processor', descriptionKa: 'AI-ით უზრუნველყოფილი ტექსტის პროცესორი', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['processor', 'writing', 'AI'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://lex.page' },
  { id: '35', name: 'Sudowrite', nameKa: 'სუდორაითი', description: 'AI creative writing assistant', descriptionKa: 'AI კრეატიული წერის ასისტენტი', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['creative', 'writing', 'fiction'], isFree: false, isK12Recommended: false, hasGeorgianUI: false, link: 'https://sudowrite.com' },
  { id: '36', name: 'Shortly AI', nameKa: 'შორთლი AI', description: 'AI writing partner for long-form content', descriptionKa: 'AI წერის პარტნიორი გრძელი კონტენტისთვის', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['long-form', 'writing', 'partner'], isFree: false, isK12Recommended: false, hasGeorgianUI: false, link: 'https://shortlyai.com' },
  { id: '37', name: 'Compose AI', nameKa: 'კომპოზ AI', description: 'AI writing automation tool', descriptionKa: 'AI წერის ავტომატიზაციის ინსტრუმენტი', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['automation', 'writing', 'productivity'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://compose.ai' },
  { id: '38', name: 'Textio', nameKa: 'ტექსტიო', description: 'Augmented writing platform', descriptionKa: 'გაფართოებული წერის პლატფორმა', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['augmented', 'writing', 'improvement'], isFree: false, isK12Recommended: false, hasGeorgianUI: false, link: 'https://textio.com' },
  { id: '39', name: 'Outwrite', nameKa: 'აუტრაითი', description: 'AI writing assistant and editor', descriptionKa: 'AI წერის ასისტენტი და რედაქტორი', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['editing', 'writing', 'assistant'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://outwrite.com' },
  { id: '40', name: 'Writer', nameKa: 'მწერალი', description: 'AI writing platform for teams', descriptionKa: 'AI წერის პლატფორმა გუნდებისთვის', category: 'Writing & Essays', categoryKa: 'წერა და ესეები', tags: ['teams', 'writing', 'collaboration'], isFree: false, isK12Recommended: false, hasGeorgianUI: false, link: 'https://writer.com' },

  // Presentation & Visualization (20 tools)
  { id: '41', name: 'Gamma', nameKa: 'გამა', description: 'AI-powered presentation maker', descriptionKa: 'AI-ით უზრუნველყოფილი პრეზენტაციების შექმნის ინსტრუმენტი', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['presentations', 'AI', 'design'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://gamma.app' },
  { id: '42', name: 'Beautiful.ai', nameKa: 'ლამაზი.აი', description: 'Smart presentation software', descriptionKa: 'ჭკვიანი პრეზენტაციების პროგრამა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['presentations', 'smart', 'design'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://beautiful.ai' },
  { id: '43', name: 'Tome', nameKa: 'ტომი', description: 'AI storytelling and presentation tool', descriptionKa: 'AI მოთხრობისა და პრეზენტაციის ინსტრუმენტი', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['storytelling', 'presentations', 'AI'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://tome.app' },
  { id: '44', name: 'Pitch', nameKa: 'პიჩი', description: 'Collaborative presentation platform', descriptionKa: 'თანამშრომლობითი პრეზენტაციების პლატფორმა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['collaboration', 'presentations', 'teams'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://pitch.com' },
  { id: '45', name: 'Canva', nameKa: 'კანვა', description: 'Design platform with AI features', descriptionKa: 'დიზაინის პლატფორმა AI ფუნქციებით', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['design', 'AI', 'graphics'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://canva.com' },
  { id: '46', name: 'Figma', nameKa: 'ფიგმა', description: 'Collaborative design tool with AI plugins', descriptionKa: 'თანამშრომლობითი დიზაინის ინსტრუმენტი AI პლაგინებით', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['design', 'collaboration', 'AI'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://figma.com' },
  { id: '47', name: 'Miro', nameKa: 'მირო', description: 'Visual collaboration platform', descriptionKa: 'ვიზუალური თანამშრომლობის პლატფორმა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['collaboration', 'visual', 'brainstorming'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://miro.com' },
  { id: '48', name: 'Genially', nameKa: 'გენიალური', description: 'Interactive content creation platform', descriptionKa: 'ინტერაქტიული კონტენტის შექმნის პლატფორმა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['interactive', 'content', 'engagement'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://genial.ly' },
  { id: '49', name: 'Prezi', nameKa: 'პრეზი', description: 'Dynamic presentation software', descriptionKa: 'დინამიური პრეზენტაციების პროგრამა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['dynamic', 'presentations', 'zoom'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://prezi.com' },
  { id: '50', name: 'Mentimeter', nameKa: 'მენტიმეტრი', description: 'Interactive presentation and polling', descriptionKa: 'ინტერაქტიული პრეზენტაციები და კენჭისყრა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['interactive', 'polling', 'engagement'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://mentimeter.com' },
  { id: '51', name: 'Visme', nameKa: 'ვიზმი', description: 'All-in-one visual content tool', descriptionKa: 'ყველაფრის-ერთში ვიზუალური კონტენტის ინსტრუმენტი', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['visual', 'content', 'design'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://visme.co' },
  { id: '52', name: 'Piktochart', nameKa: 'პიქტოჩარტი', description: 'Infographic and chart maker', descriptionKa: 'ინფოგრაფიკისა და ცხრილების შექმნის ინსტრუმენტი', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['infographics', 'charts', 'data'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://piktochart.com' },
  { id: '53', name: 'Easel.ly', nameKa: 'იზელი', description: 'Simple infographic design tool', descriptionKa: 'მარტივი ინფოგრაფიკის დიზაინის ინსტრუმენტი', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['infographics', 'simple', 'design'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://easel.ly' },
  { id: '54', name: 'Lucidchart', nameKa: 'ლუსიდჩარტი', description: 'Intelligent diagramming application', descriptionKa: 'ინტელექტუალური დიაგრამების აპლიკაცია', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['diagrams', 'intelligent', 'flowcharts'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://lucidchart.com' },
  { id: '55', name: 'Mindmeister', nameKa: 'გონების ოსტატი', description: 'Online mind mapping tool', descriptionKa: 'ონლაინ გონების რუკების ინსტრუმენტი', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['mind-mapping', 'brainstorming', 'collaboration'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://mindmeister.com' },
  { id: '56', name: 'Conceptboard', nameKa: 'კონცეფტუალური დაფა', description: 'Visual collaboration workspace', descriptionKa: 'ვიზუალური თანამშრომლობის სამუშაო სივრცე', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['collaboration', 'visual', 'workspace'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://conceptboard.com' },
  { id: '57', name: 'Creately', nameKa: 'კრეატივი', description: 'Visual workspace for innovation', descriptionKa: 'ვიზუალური სამუშაო სივრცე ინოვაციისთვის', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['visual', 'innovation', 'collaboration'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://creately.com' },
  { id: '58', name: 'Whimsical', nameKa: 'ვიმსიკალი', description: 'Visual workspace for thinking', descriptionKa: 'ვიზუალური სამუშაო სივრცე ფიქრისთვის', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['visual', 'thinking', 'diagrams'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://whimsical.com' },
  { id: '59', name: 'Excalidraw', nameKa: 'ექსკალიდროუ', description: 'Virtual collaborative whiteboard', descriptionKa: 'ვირტუალური თანამშრომლობითი დაფა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['whiteboard', 'collaborative', 'sketching'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://excalidraw.com' },
  { id: '60', name: 'Chartio', nameKa: 'ჩარტიო', description: 'Data visualization platform', descriptionKa: 'მონაცემების ვიზუალიზაციის პლატფორმა', category: 'Presentation & Visualization', categoryKa: 'პრეზენტაცია და ვიზუალიზაცია', tags: ['data', 'visualization', 'analytics'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://chartio.com' },

  // STEM Tools (20 tools)
  { id: '61', name: 'Wolfram Alpha', nameKa: 'ვოლფრამ ალფა', description: 'Computational knowledge engine', descriptionKa: 'გამოთვლითი ცოდნის ძრავა', category: 'STEM', categoryKa: 'STEM', tags: ['computation', 'math', 'science'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://wolframalpha.com' },
  { id: '62', name: 'Desmos', nameKa: 'დესმოსი', description: 'Advanced graphing calculator', descriptionKa: 'განვითარებული გრაფიკული კალკულატორი', category: 'STEM', categoryKa: 'STEM', tags: ['graphing', 'calculator', 'math'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://desmos.com' },
  { id: '63', name: 'GeoGebra', nameKa: 'გეოგებრა', description: 'Dynamic mathematics software', descriptionKa: 'დინამიური მათემატიკის პროგრამა', category: 'STEM', categoryKa: 'STEM', tags: ['mathematics', 'geometry', 'dynamic'], isFree: true, isK12Recommended: true, hasGeorgianUI: true, link: 'https://geogebra.org' },
  { id: '64', name: 'PhET Simulations', nameKa: 'PhET სიმულაციები', description: 'Interactive science simulations', descriptionKa: 'ინტერაქტიული მეცნიერული სიმულაციები', category: 'STEM', categoryKa: 'STEM', tags: ['simulations', 'science', 'interactive'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://phet.colorado.edu' },
  { id: '65', name: 'Symbolab', nameKa: 'სიმბოლაბი', description: 'Step-by-step math solver', descriptionKa: 'ნაბიჯ-ნაბიჯ მათემატიკური ამომხსნელი', category: 'STEM', categoryKa: 'STEM', tags: ['math', 'solver', 'step-by-step'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://symbolab.com' },
  { id: '66', name: 'Photomath', nameKa: 'ფოტომათი', description: 'Camera-based math problem solver', descriptionKa: 'კამერაზე დაფუძნებული მათემატიკური ამოცანების ამომხსნელი', category: 'STEM', categoryKa: 'STEM', tags: ['camera', 'math', 'solver'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://photomath.net' },
  { id: '67', name: 'Khan Academy', nameKa: 'ხან აკადემია', description: 'Free online courses and practice', descriptionKa: 'უფასო ონლაინ კურსები და პრაქტიკა', category: 'STEM', categoryKa: 'STEM', tags: ['courses', 'practice', 'education'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://khanacademy.org' },
  { id: '68', name: 'Brilliant', nameKa: 'ბრილიანტი', description: 'Interactive STEM learning platform', descriptionKa: 'ინტერაქტიული STEM სწავლების პლატფორმა', category: 'STEM', categoryKa: 'STEM', tags: ['interactive', 'STEM', 'learning'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://brilliant.org' },
  { id: '69', name: 'Mathway', nameKa: 'მათვეი', description: 'Math problem solver with steps', descriptionKa: 'მათემატიკური ამოცანების ამომხსნელი ნაბიჯებით', category: 'STEM', categoryKa: 'STEM', tags: ['math', 'solver', 'steps'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://mathway.com' },
  { id: '70', name: 'Socratic by Google', nameKa: 'სოკრატე გუგლისგან', description: 'AI-powered homework helper', descriptionKa: 'AI-ით უზრუნველყოფილი საშინაო დავალების მეხმარე', category: 'STEM', categoryKa: 'STEM', tags: ['homework', 'AI', 'helper'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://socratic.org' },
  { id: '71', name: 'Maple Calculator', nameKa: 'მეიპლ კალკულატორი', description: 'Advanced math calculator app', descriptionKa: 'განვითარებული მათემატიკური კალკულატორის აპი', category: 'STEM', categoryKa: 'STEM', tags: ['calculator', 'advanced', 'math'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://maplesoft.com/products/maple/maplecalculator' },
  { id: '72', name: 'Microsoft Math Solver', nameKa: 'მაიკროსოფტ მათ ამომხსნელი', description: 'Math problem solver by Microsoft', descriptionKa: 'მათემატიკური ამოცანების ამომხსნელი მაიკროსოფტისგან', category: 'STEM', categoryKa: 'STEM', tags: ['math', 'solver', 'Microsoft'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://math.microsoft.com' },
  { id: '73', name: 'Cymath', nameKa: 'საიმათი', description: 'Math problem solver with steps', descriptionKa: 'მათემატიკური ამოცანების ამომხსნელი ნაბიჯებით', category: 'STEM', categoryKa: 'STEM', tags: ['math', 'solver', 'steps'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://cymath.com' },
  { id: '74', name: 'Labster', nameKa: 'ლაბსტერი', description: 'Virtual lab simulations', descriptionKa: 'ვირტუალური ლაბორატორიის სიმულაციები', category: 'STEM', categoryKa: 'STEM', tags: ['lab', 'simulations', 'virtual'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://labster.com' },
  { id: '75', name: 'ChemSketch', nameKa: 'ქემსკეჩი', description: 'Chemical structure drawing tool', descriptionKa: 'ქიმიური სტრუქტურების ხატვის ინსტრუმენტი', category: 'STEM', categoryKa: 'STEM', tags: ['chemistry', 'structure', 'drawing'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://acdlabs.com/resources/free-chemistry-software-apps/chemsketch' },
  { id: '76', name: 'Stellarium', nameKa: 'სტელარიუმი', description: 'Open source planetarium software', descriptionKa: 'ღია კოდის პლანეტარიუმის პროგრამა', category: 'STEM', categoryKa: 'STEM', tags: ['astronomy', 'planetarium', 'stars'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://stellarium.org' },
  { id: '77', name: 'Scratch for Physics', nameKa: 'სკრეჩი ფიზიკისთვის', description: 'Visual physics simulations', descriptionKa: 'ვიზუალური ფიზიკის სიმულაციები', category: 'STEM', categoryKa: 'STEM', tags: ['physics', 'visual', 'simulations'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://scratch.mit.edu' },
  { id: '78', name: 'Algodoo', nameKa: 'ალგოდუ', description: '2D physics sandbox', descriptionKa: '2D ფიზიკის ქვიშაყუთი', category: 'STEM', categoryKa: 'STEM', tags: ['physics', '2D', 'sandbox'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://algodoo.com' },
  { id: '79', name: 'Circuit Simulator', nameKa: 'წრედის სიმულატორი', description: 'Electronic circuit simulation', descriptionKa: 'ელექტრონული წრედის სიმულაცია', category: 'STEM', categoryKa: 'STEM', tags: ['electronics', 'circuit', 'simulation'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://falstad.com/circuit' },
  { id: '80', name: 'Tinkercad', nameKa: 'ტინკერკადი', description: '3D design and electronics simulator', descriptionKa: '3D დიზაინისა და ელექტრონიკის სიმულატორი', category: 'STEM', categoryKa: 'STEM', tags: ['3D', 'design', 'electronics'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://tinkercad.com' },

  // Language Learning (20 tools)
  { id: '81', name: 'Duolingo', nameKa: 'დუოლინგო', description: 'Popular language learning app', descriptionKa: 'პოპულარული ენების სწავლების აპი', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['languages', 'learning', 'gamified'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://duolingo.com' },
  { id: '82', name: 'Babbel', nameKa: 'ბაბელი', description: 'Practical language learning platform', descriptionKa: 'პრაქტიკული ენების სწავლების პლატფორმა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['practical', 'languages', 'conversation'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://babbel.com' },
  { id: '83', name: 'Busuu', nameKa: 'ბუსუ', description: 'Social language learning community', descriptionKa: 'სოციალური ენების სწავლების საზოგადოება', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['social', 'community', 'languages'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://busuu.com' },
  { id: '84', name: 'Memrise', nameKa: 'მემრაისი', description: 'Memory-based language learning', descriptionKa: 'მეხსიერებაზე დაფუძნებული ენების სწავლება', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['memory', 'languages', 'flashcards'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://memrise.com' },
  { id: '85', name: 'Anki', nameKa: 'ანკი', description: 'Spaced repetition flashcard system', descriptionKa: 'შორეული განმეორების ფლეშ ბარათების სისტემა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['flashcards', 'spaced-repetition', 'memory'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://ankiweb.net' },
  { id: '86', name: 'Quizlet', nameKa: 'კვიზლეტი', description: 'Study tools and flashcards', descriptionKa: 'სასწავლო ინსტრუმენტები და ფლეშ ბარათები', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['flashcards', 'study', 'vocabulary'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://quizlet.com' },
  { id: '87', name: 'HelloTalk', nameKa: 'ჰელოუტოკი', description: 'Language exchange community', descriptionKa: 'ენების გაცვლის საზოგადოება', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['exchange', 'community', 'conversation'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://hellotalk.com' },
  { id: '88', name: 'Tandem', nameKa: 'ტანდემი', description: 'Language exchange platform', descriptionKa: 'ენების გაცვლის პლატფორმა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['exchange', 'conversation', 'native'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://tandem.net' },
  { id: '89', name: 'Speaky', nameKa: 'სპიკი', description: 'Free language exchange community', descriptionKa: 'უფასო ენების გაცვლის საზოგადოება', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['free', 'exchange', 'community'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://speaky.com' },
  { id: '90', name: 'Lingoda', nameKa: 'ლინგოდა', description: 'Online language school', descriptionKa: 'ონლაინ ენების სკოლა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['school', 'classes', 'structured'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://lingoda.com' },
  { id: '91', name: 'Italki', nameKa: 'აიტალკი', description: 'Online language tutoring platform', descriptionKa: 'ონლაინ ენების რეპეტიტორის პლატფორმა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['tutoring', 'one-on-one', 'teachers'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://italki.com' },
  { id: '92', name: 'Preply', nameKa: 'პრეპლი', description: 'Online tutoring marketplace', descriptionKa: 'ონლაინ რეპეტიტორობის ბაზრობა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['tutoring', 'marketplace', 'personalized'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://preply.com' },
  { id: '93', name: 'Rosetta Stone', nameKa: 'როზეტის ქვა', description: 'Immersive language learning method', descriptionKa: 'ენების სწავლების იმერსიული მეთოდი', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['immersive', 'method', 'established'], isFree: false, isK12Recommended: true, hasGeorgianUI: false, link: 'https://rosettastone.com' },
  { id: '94', name: 'Mondly', nameKa: 'მონდლი', description: 'AI-powered language learning', descriptionKa: 'AI-ით უზრუნველყოფილი ენების სწავლება', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['AI', 'interactive', 'AR/VR'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://mondly.com' },
  { id: '95', name: 'Speechling', nameKa: 'სპიჩლინგი', description: 'Pronunciation training platform', descriptionKa: 'გამოთქმის ვარჯიშის პლატფორმა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['pronunciation', 'speaking', 'feedback'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://speechling.com' },
  { id: '96', name: 'ELSA Speak', nameKa: 'ელსა სპიკი', description: 'AI English pronunciation coach', descriptionKa: 'AI ინგლისური გამოთქმის მწრთნელი', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['pronunciation', 'English', 'AI'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://elsaspeak.com' },
  { id: '97', name: 'Lingvist', nameKa: 'ლინგვისტი', description: 'AI-adaptive vocabulary learning', descriptionKa: 'AI-ადაპტიური ლექსიკის სწავლება', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['vocabulary', 'adaptive', 'AI'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://lingvist.com' },
  { id: '98', name: 'FluentU', nameKa: 'ფლუენტიუ', description: 'Real-world video language learning', descriptionKa: 'რეალურ სამყაროზე დაფუძნებული ვიდეოებით ენის შესწავლა', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['video', 'immersion', 'real-world'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://fluentu.com' },
  { id: '99', name: 'HiNative', nameKa: 'ჰაინეითივი', description: 'Q&A community for language learners', descriptionKa: 'კითხვა-პასუხის საზოგადოება ენის შემსწავლელთათვის', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['q&a', 'community', 'native-speakers'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://hinative.com' },
  { id: '100', name: 'Clozemaster', nameKa: 'ქლოუზმასტერი', description: 'Gamified language learning through context', descriptionKa: 'გეიმიფიცირებული ენის შესწავლა კონტექსტის საშუალებით', category: 'Language Learning', categoryKa: 'ენების შესწავლა', tags: ['gamified', 'context', 'vocabulary'], isFree: true, isK12Recommended: true, hasGeorgianUI: false, link: 'https://clozemaster.com' },
];

export const SUPER_ASSISTANTS: Assistant[] = [
  {
    id: 'research-assistant',
    name: 'კვლევის ექსპერტი',
    nameEn: 'Research Expert',
    description: 'ეხმარება კვლევის პროცესში, წყაროების მოძიებასა და ანალიზში.',
    descriptionEn: 'Assists with the research process, finding and analyzing sources.',
    icon: Brain,
    category: 'Super Assistant'
  },
  {
    id: 'planning-facilitator',
    name: 'დაგეგმვის ფასილიტატორი',
    nameEn: 'Planning Facilitator',
    description: 'ეხმარება პროექტების დაგეგმვაში, ამოცანების დაყოფასა და ვადების განსაზღვრაში.',
    descriptionEn: 'Helps plan projects, break down tasks, and set deadlines.',
    icon: Target,
    category: 'Super Assistant'
  },
   {
    id: 'writing-tutor',
    name: 'წერის რეპეტიტორი',
    nameEn: 'Writing Tutor',
    description: 'ამოწმებს ტექსტს, იძლევა რეკომენდაციებს სტილისა და სტრუქტურის გასაუმჯობესებლად.',
    descriptionEn: 'Checks text, gives recommendations for improving style and structure.',
    icon: FileText,
    category: 'Super Assistant'
  }
];

export const AI_TEAMMATES: AITeammate[] = [
  {
    id: 'synthesizer',
    name: 'სინთეზატორი',
    nameEn: 'Synthesizer',
    description: 'აერთიანებს სხვადასხვა იდეასა და წყაროს ერთიან, ლოგიკურ სურათად.',
    descriptionEn: 'Combines different ideas and sources into a coherent picture.',
    icon: Users,
    role: 'synthesizer'
  },
  {
    id: 'devil-advocate',
    name: 'ეშმაკის ადვოკატი',
    nameEn: 'Devil\'s Advocate',
    description: 'პოულობს სუსტ წერტილებს არგუმენტებში და გთავაზობს ალტერნატიულ შეხედულებებს.',
    descriptionEn: 'Finds weak spots in arguments and offers alternative viewpoints.',
    icon: AlertTriangle,
    role: 'devil_advocate'
  },
  {
    id: 'facilitator',
    name: 'ფასილიტატორი',
    nameEn: 'Facilitator',
    description: 'ზრუნავს პროცესის სტრუქტურაზე და გუნდის პროდუქტიულობაზე.',
    descriptionEn: 'Manages the process structure and team productivity.',
    icon: Shield,
    role: 'facilitator'
  }
];

export const LOGIC_TOOLS = [
    {
        id: 'condition-keyword',
        name: 'პირობა: საკვანძო სიტყვა',
        nameEn: 'Condition: Keyword',
        description: 'ამოწმებს, შეიცავს თუ არა წინა ეტაპის შედეგი კონკრეტულ სიტყვას.',
        descriptionEn: 'Checks if the output of the previous step contains a specific keyword.',
        icon: GitBranch,
        category: 'Logic'
    }
];

export const WEB_SEARCH_TOOL = {
    id: 'web_search',
    name: 'ინტერნეტში ძიება',
    nameEn: 'Web Search',
    description: 'ეძებს ვებ-გვერდებს აქტუალური ინფორმაციისთვის.',
    descriptionEn: 'Searches the web for up-to-date information.',
    icon: Search,
};

export const TOOLS = [
    WEB_SEARCH_TOOL
];

export const AGENTS = [
    {
        id: 'general-purpose-agent',
        name: 'მთავარი აგენტი',
        nameEn: 'General Purpose Agent',
        description: 'ასრულებს კომპლექსურ დავალებებს, გეგმავს ნაბიჯებს და იყენებს სხვა ინსტრუმენტებს.',
        descriptionEn: 'Performs complex tasks by planning steps and using other tools.',
        icon: Bot,
        category: 'Agents'
    }
];