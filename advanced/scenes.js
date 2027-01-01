function section1(svg){
                svg.selectAll('*').remove();
                setupDefs(svg);
                renderScene(svg, 560, 560, {
                    nodes: [{id: 'core', type: 'circle', x: 0.5, y: 0.5, r: 50, label: 'Reasoning', color: 'blue', delay: 0}],
                    edges: [],
                    labels: [{text: 'Foundations', x: 0.5, y: 0.15, size: 13}]
                });}
function section2(svg){
                svg.selectAll('*').remove();
                setupDefs(svg);
                renderScene(svg, 560, 560, {
                    nodes: [
                        {id: 's1', type: 'rect', x: 0.2, y: 0.5, w: 100, h: 36, label: 'Step 1', color: 'blue', delay: 0},
                        {id: 's2', type: 'rect', x: 0.5, y: 0.5, w: 100, h: 36, label: 'Step 2', color: 'green', delay: 150},
                        {id: 's3', type: 'rect', x: 0.8, y: 0.5, w: 100, h: 36, label: 'Step 3', color: 'orange', delay: 300}
                    ],
                    edges: [
                        {from: 's1', to: 's2', color: 'blue', marker: 'arrowBlue', delay: 450},
                        {from: 's2', to: 's3', color: 'green', marker: 'arrowGreen', delay: 550}
                    ]
                });}
function section3(svg){
                svg.selectAll('*').remove();
                setupDefs(svg);
                renderScene(svg, 560, 560, {
                    nodes: [
                        {id: 'goal', type: 'diamond', x: 0.5, y: 0.2, s: 50, label: 'Goal', color: 'blue', delay: 0},
                        {id: 'p1', type: 'rect', x: 0.25, y: 0.6, w: 90, h: 32, label: 'Path 1', color: 'green', delay: 150},
                        {id: 'p2', type: 'rect', x: 0.75, y: 0.6, w: 90, h: 32, label: 'Path 2', color: 'orange', delay: 200}
                    ],
                    edges: [
                        {from: 'goal', to: 'p1', color: 'green', delay: 350},
                        {from: 'goal', to: 'p2', color: 'orange', delay: 400}
                    ]
                });}
function section4(svg){
                svg.selectAll('*').remove();
                setupDefs(svg);
                renderScene(svg, 560, 560, {
                    nodes: [
                        {id: 'attempt', type: 'rect', x: 0.3, y: 0.5, w: 100, h: 40, label: 'Attempt', color: 'blue', delay: 0},
                        {id: 'eval', type: 'rect', x: 0.7, y: 0.5, w: 100, h: 40, label: 'Evaluate', color: 'purple', delay: 150}
                    ],
                    edges: [
                        {from: 'attempt', to: 'eval', color: 'blue', marker: 'arrowBlue', delay: 300},
                        {from: 'eval', to: 'attempt', color: 'orange', dash: '4,3', marker: 'arrowOrange', delay: 400}
                    ],
                    labels: [{text: 'Feedback Loop', x: 0.5, y: 0.15, size: 12}]
                });}
function section5(svg){
                svg.selectAll('*').remove();
                setupDefs(svg);
                renderScene(svg, 560, 560, {
                    nodes: [
                        {id: 'in', type: 'circle', x: 0.2, y: 0.5, r: 50, label: 'Input', color: 'blue', delay: 0},
                        {id: 'opt', type: 'diamond', x: 0.5, y: 0.5, s: 55, label: 'Optimize', color: 'green', delay: 150},
                        {id: 'out', type: 'circle', x: 0.8, y: 0.5, r: 50, label: 'Output', color: 'orange', delay: 300}
                    ],
                    edges: [
                        {from: 'in', to: 'opt', color: 'blue', marker: 'arrowBlue', delay: 450},
                        {from: 'opt', to: 'out', color: 'orange', marker: 'arrowOrange', delay: 550}
                    ]
                });}
const scenes = [section1,section1,section1,section2,section2,section2,section3,section3,section3,section4,section4,section4,section5,section5,section5];
