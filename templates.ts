
import { CanvasTemplate } from './types';
import { SUPER_ASSISTANTS, CORE_TOOLS } from './constants';

const getInputNode = () => CORE_TOOLS.find(t => t.id === 'input-text');
const getOutputNode = () => CORE_TOOLS.find(t => t.id === 'output-display');
const getResearchAssistant = () => SUPER_ASSISTANTS.find(a => a.id === 'research-assistant');
const getPlanningAssistant = () => SUPER_ASSISTANTS.find(a => a.id === 'planning-facilitator');
const getWritingTutor = () => SUPER_ASSISTANTS.find(a => a.id === 'writing-tutor');

export const TEMPLATES: CanvasTemplate[] = [
    {
        id: 'essay-planner',
        name: 'Essay Planner',
        nameKa: 'ესეს დამგეგმავი',
        description: 'A complete workflow to brainstorm, outline, and refine an essay from a topic.',
        descriptionKa: 'სრული სამუშაო პროცესი ესეს თემის იდეების გენერირების, მონახაზის შექმნისა და დახვეწისთვის.',
        iconName: 'FileText',
        nodes: [
            { type: 'input', data: getInputNode()!, position: { x: 50, y: 200 } },
            { type: 'assistant', data: getResearchAssistant()!, position: { x: 300, y: 50 } },
            { type: 'assistant', data: getPlanningAssistant()!, position: { x: 550, y: 200 } },
            { type: 'assistant', data: getWritingTutor()!, position: { x: 300, y: 350 } },
            { type: 'output', data: getOutputNode()!, position: { x: 800, y: 200 } }
        ],
        connections: [
            { fromIndex: 0, toIndex: 1, fromHandle: 'output' },
            { fromIndex: 0, toIndex: 3, fromHandle: 'output' },
            { fromIndex: 1, toIndex: 2, fromHandle: 'output' },
            { fromIndex: 3, toIndex: 2, fromHandle: 'output' },
            { fromIndex: 2, toIndex: 4, fromHandle: 'output' }
        ]
    },
    {
        id: 'lesson-planner',
        name: 'Lesson Planner',
        nameKa: 'გაკვეთილის გეგმის შემქმნელი',
        description: 'For teachers: Generate learning objectives, activities, and assessments for any topic.',
        descriptionKa: 'მასწავლებლებისთვის: შექმენით გაკვეთილის მიზნები, აქტივობები და შეფასებები ნებისმიერი თემისთვის.',
        iconName: 'GraduationCap',
        nodes: [
            { type: 'input', data: getInputNode()!, position: { x: 50, y: 150 } },
            { type: 'assistant', data: getPlanningAssistant()!, position: { x: 300, y: 50 } },
            { type: 'assistant', data: getPlanningAssistant()!, position: { x: 300, y: 250 } },
            { type: 'output', data: getOutputNode()!, position: { x: 550, y: 150 } }
        ],
        connections: [
            { fromIndex: 0, toIndex: 1, fromHandle: 'output' },
            { fromIndex: 0, toIndex: 2, fromHandle: 'output' },
            { fromIndex: 1, toIndex: 3, fromHandle: 'output' },
            { fromIndex: 2, toIndex: 3, fromHandle: 'output' }
        ]
    }
];
