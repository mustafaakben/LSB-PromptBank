const PROMPTS = [
  // --- Teaching & Pedagogy (25 prompts) ---
  {
    title: "Design Learning Outcomes with Bloom's Taxonomy",
    desc: "Create measurable, progressive learning objectives aligned with cognitive complexity levels for any course or module.",
    category: "teaching",
    attachments: ["Course syllabus.pdf", "Program requirements.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "30-45 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["curriculum design", "assessment", "learning objectives", "pedagogy"],
    prompt: `Act as an experienced curriculum designer at  specializing in learning outcome development.

I need to create comprehensive learning outcomes for my course using Bloom's Taxonomy. Please help me:

1. Generate 6-8 measurable learning outcomes that progress through Bloom's cognitive levels (Remember, Understand, Apply, Analyze, Evaluate, Create)
2. Ensure each outcome uses appropriate action verbs for its cognitive level
3. Align outcomes with assessment strategies
4. Include both content knowledge and skill development
5. Format each outcome using the SMART criteria (Specific, Measurable, Achievable, Relevant, Time-bound)

Course information: [Provide your course title, level, and key topics]
Target audience: [Describe student level and background]

Please provide the outcomes in a table format with columns for: Cognitive Level | Learning Outcome | Action Verbs Used | Assessment Method`
  },
  {
    title: "Create Rubric from Assignment Description",
    desc: "Transform assignment instructions into a comprehensive, transparent grading rubric with clear criteria and performance levels.",
    category: "teaching",
    attachments: ["Assignment instructions.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "45-60 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["assessment", "rubrics", "evaluation", "grading", "transparency"],
    prompt: `Act as an assessment specialist with expertise in rubric development for higher education.

Transform my assignment description into a detailed analytic rubric. Please:

1. Identify 4-6 key assessment criteria based on the assignment goals
2. Create 4 performance levels (Exemplary, Proficient, Developing, Beginning)
3. Write specific, observable descriptors for each criterion at each level
4. Assign point values or percentages to each criterion
5. Include a row for overall quality/synthesis if appropriate
6. Add space for qualitative feedback

Assignment details: [Paste your assignment description here]
Course level: [Undergraduate/Graduate]
Total points: [Specify total point value]

Format as a table with clear descriptions that students can use for self-assessment before submission.`
  },
  {
    title: "Design Active Learning Activities",
    desc: "Convert passive lecture content into engaging, student-centered activities that promote deep learning and participation.",
    category: "teaching",
    attachments: ["Lecture notes.pdf", "Learning objectives.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-90 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["active learning", "engagement", "pedagogy", "student-centered", "activities"],
    prompt: `Act as an instructional designer specializing in active learning pedagogies.

Help me transform my lecture content into active learning experiences. For my topic, please design:

1. A 5-minute engagement activity to activate prior knowledge
2. Two 10-15 minute collaborative learning activities (think-pair-share, jigsaw, gallery walk, etc.)
3. One problem-based learning scenario (20-25 minutes)
4. A 5-minute closure activity for synthesis and reflection
5. Alternative activities for online/hybrid delivery

Topic: [Your lecture topic]
Class size: [Number of students]
Class duration: [Length of class period]
Learning objectives: [List 2-3 key objectives]

For each activity, provide:
- Clear instructions for students
- Time allocation
- Materials needed
- Facilitation tips
- Assessment/feedback strategies`
  },
  {
    title: "Generate Discussion Questions Using QFT",
    desc: "Create thought-provoking discussion questions using the Question Formulation Technique to stimulate critical thinking.",
    category: "teaching",
    attachments: ["Reading assignment.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "30-45 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["discussion", "critical thinking", "questions", "QFT", "engagement"],
    prompt: `Act as a discussion facilitator expert trained in the Question Formulation Technique (QFT).

Generate discussion questions for my class that promote critical thinking and student engagement:

1. Create 3 closed-ended questions for factual understanding
2. Develop 5 open-ended questions that encourage analysis and evaluation
3. Design 2 provocative questions that challenge assumptions
4. Formulate 3 application questions connecting theory to practice
5. Include 2 synthesis questions that integrate multiple concepts

Topic/Reading: [Describe the content or paste key excerpts]
Course context: [Course name and level]
Discussion format: [In-person, online synchronous, or asynchronous]

Organize questions by:
- Cognitive complexity (low to high)
- Suggested sequence for discussion
- Potential follow-up probes for each question
- Time estimate for discussing each question`
  },
  {
    title: "Develop Differentiated Instruction Plan",
    desc: "Create multiple pathways for diverse learners to access content, engage with material, and demonstrate understanding.",
    category: "teaching",
    attachments: ["Class roster with needs.xlsx", "Unit plan.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["differentiation", "inclusive teaching", "UDL", "accessibility", "diverse learners"],
    prompt: `Act as an inclusive education specialist focused on Universal Design for Learning (UDL).

Design a differentiated instruction plan for my diverse classroom:

1. Content Differentiation:
   - Create 3 levels of reading/resources (approaching, at, beyond grade level)
   - Provide multiple representation formats (visual, auditory, kinesthetic)

2. Process Differentiation:
   - Design tiered activities for different readiness levels
   - Offer choice in learning activities and grouping strategies

3. Product Differentiation:
   - Develop 5 options for students to demonstrate learning
   - Create varied assessment formats

4. Learning Environment:
   - Suggest flexible seating/workspace arrangements
   - Recommend assistive technologies and supports

Topic/Unit: [Describe your teaching unit]
Student diversity: [Describe learning differences, backgrounds]
Time frame: [Unit duration]
Available resources: [Technology, support staff, materials]

Include specific accommodations and modifications as needed.`
  },
  {
    title: "Write Engaging Lecture Introduction",
    desc: "Craft compelling lecture openings that capture attention, establish relevance, and activate prior knowledge.",
    category: "teaching",
    attachments: ["Lecture outline.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "20-30 minutes",
    complexity: "beginner",
    collaborationType: "individual",
    tags: ["lecture design", "engagement", "introductions", "student attention", "activation"],
    prompt: `Act as a master lecturer specializing in student engagement strategies.

Create an engaging 5-minute introduction for my lecture that includes:

1. Hook (1 minute):
   - Provocative question, surprising statistic, or relevant anecdote
   - Connection to current events or student experiences

2. Learning Objectives (1 minute):
   - Clear statement of what students will learn
   - Why this matters for their academic/professional future

3. Activation (2 minutes):
   - Quick activity to surface prior knowledge
   - Diagnostic question to gauge understanding

4. Roadmap (1 minute):
   - Overview of lecture structure
   - Key concepts to be covered

Lecture topic: [Your topic]
Course context: [Course name, level, place in curriculum]
Student background: [Prior courses, major, year]

Provide 2 alternative hooks for different learning styles.`
  },
  {
    title: "Design Formative Assessment Strategy",
    desc: "Create low-stakes assessments to monitor student learning and provide timely feedback throughout the course.",
    category: "teaching",
    attachments: ["Course calendar.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-75 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["formative assessment", "feedback", "evaluation", "student progress", "low-stakes"],
    prompt: `Act as an assessment expert specializing in formative evaluation.

Develop a comprehensive formative assessment plan for my course:

1. Weekly Strategies (5 options):
   - Quick techniques for checking understanding
   - Digital tools and analog methods
   - Time requirement: 2-5 minutes each

2. Mid-Module Assessments (3 options):
   - More substantial progress checks
   - Self and peer assessment components
   - Time requirement: 10-15 minutes

3. Feedback Mechanisms:
   - Efficient grading approaches
   - Rubrics or checklists for quick feedback
   - Student self-reflection prompts

4. Data Use:
   - How to track patterns in student understanding
   - When and how to adjust instruction

Course: [Course name and level]
Class size: [Number of students]
Meeting frequency: [Times per week]
Technology available: [LMS, clickers, etc.]

Include specific examples aligned with my content area.`
  },
  {
    title: "Create Scaffolded Assignment Sequence",
    desc: "Break complex projects into manageable stages with progressive skill development and built-in feedback loops.",
    category: "teaching",
    attachments: ["Final project requirements.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "75-90 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["scaffolding", "assignment design", "skill development", "feedback", "project management"],
    prompt: `Act as an instructional design expert in scaffolding and assignment sequencing.

Design a scaffolded assignment sequence for my major project:

1. Break down the final project into 4-6 progressive stages
2. For each stage, specify:
   - Learning objectives and skills developed
   - Deliverables and evaluation criteria
   - Feedback type (peer, self, instructor)
   - Time allocation and due dates
   - Resources and support needed

3. Create connections between stages:
   - How each builds on the previous
   - Revision opportunities
   - Integration points

4. Develop support materials:
   - Checklist for each stage
   - Examples of successful work
   - Common pitfalls to avoid

Final project: [Describe the major assignment]
Course timeline: [Weeks available]
Student level: [Year and experience level]
Available support: [Writing center, tutors, etc.]`
  },
  {
    title: "Facilitate Productive Group Work",
    desc: "Structure collaborative learning experiences that ensure accountability, equal participation, and meaningful outcomes.",
    category: "teaching",
    attachments: ["Group project description.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-75 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["group work", "collaboration", "teamwork", "accountability", "peer learning"],
    prompt: `Act as a collaborative learning specialist with expertise in team-based learning.

Design a structured group work plan that ensures productive collaboration:

1. Group Formation:
   - Optimal size and composition strategies
   - Role assignments and rotations
   - Team contract template

2. Task Structure:
   - Clear division of labor
   - Interdependent components requiring collaboration
   - Individual and group accountability measures

3. Process Supports:
   - Meeting templates and agendas
   - Communication protocols
   - Conflict resolution strategies

4. Assessment Strategy:
   - Peer evaluation criteria and process
   - Individual vs. group grade components
   - Self-reflection requirements

5. Monitoring Tools:
   - Progress check-in points
   - Red flags to watch for
   - Intervention strategies

Project: [Describe the group assignment]
Duration: [Timeline for project]
Class size and level: [Number of students, year]`
  },
  {
    title: "Write Effective Assignment Instructions",
    desc: "Craft clear, comprehensive assignment guidelines that minimize confusion and maximize student success.",
    category: "teaching",
    attachments: ["Assignment concept.txt"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "45-60 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["assignment design", "instructions", "clarity", "student success", "communication"],
    prompt: `Act as a technical writing expert specializing in educational instructions.

Transform my assignment concept into clear, comprehensive instructions:

1. Assignment Overview:
   - Purpose and learning objectives
   - Connection to course goals
   - Real-world relevance

2. Detailed Requirements:
   - Specific deliverables and format specifications
   - Content requirements with examples
   - Length/scope parameters
   - Citation and documentation requirements

3. Process Guidance:
   - Suggested timeline with milestones
   - Resources and research strategies
   - Common mistakes to avoid

4. Evaluation Criteria:
   - What excellence looks like (exemplar description)
   - Grading rubric preview
   - Weight of different components

5. Logistics:
   - Submission instructions
   - Late policy
   - Academic integrity reminders

Assignment concept: [Describe your assignment idea]
Course level: [Undergraduate/Graduate]
Due date and timeline: [Available time for completion]`
  },
  {
    title: "Design Online Discussion Forums",
    desc: "Create engaging asynchronous discussions that build community and deepen understanding in online courses.",
    category: "teaching",
    attachments: ["Weekly topics.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-90 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["online learning", "discussion forums", "asynchronous", "community building", "engagement"],
    prompt: `Act as an online learning specialist with expertise in asynchronous engagement.

Design effective online discussion forums for my course:

1. Discussion Structure:
   - Initial post requirements (length, elements, deadline)
   - Response requirements (number, quality criteria, deadline)
   - Synthesis or summary expectations

2. Weekly Prompts (create 3 examples):
   - Thought-provoking questions aligned with learning objectives
   - Multiple entry points for different perspectives
   - Clear connection to readings/materials

3. Facilitation Strategy:
   - Instructor presence and response pattern
   - How to encourage peer interaction
   - Techniques for deepening discussions

4. Community Building:
   - Ice-breaker discussions
   - Informal spaces for connection
   - Peer learning partnerships

5. Assessment Approach:
   - Rubric for quality contributions
   - Participation tracking method
   - Feedback frequency and format

Course: [Course name and format]
Platform: [LMS being used]
Class size: [Number of students]
Weekly time commitment expected: [Hours for discussions]`
  },
  {
    title: "Develop Case Study Teaching Plan",
    desc: "Transform real-world scenarios into powerful learning experiences using case-based instruction methods.",
    category: "teaching",
    attachments: ["Case materials.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["business", "medicine", "law", "education", "social work"],
    timeEstimate: "75-90 minutes",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["case studies", "experiential learning", "problem-based learning", "real-world application", "analysis"],
    prompt: `Act as a case-based learning expert with experience in professional education.

Create a comprehensive case study teaching plan:

1. Case Preparation:
   - Key learning objectives aligned with the case
   - Background knowledge students need
   - Pre-class assignments or readings

2. Case Introduction (10 minutes):
   - Hook to generate interest
   - Context setting without giving away analysis
   - Key questions to consider

3. Small Group Analysis (20 minutes):
   - Specific questions for groups to address
   - Analytical frameworks to apply
   - Deliverables from group work

4. Large Group Discussion (25 minutes):
   - Facilitation questions in sequence
   - Board work plan for capturing ideas
   - How to handle multiple valid perspectives

5. Debrief and Application (15 minutes):
   - Key takeaways to emphasize
   - Connection to theory/principles
   - Transfer to other contexts

Case topic: [Brief description]
Course context: [Field and level]
Class size: [Number of students]`
  },
  {
    title: "Create Exam Study Guide",
    desc: "Design comprehensive study materials that guide student preparation and promote deep understanding.",
    category: "teaching",
    attachments: ["Exam topics.doc", "Course materials list.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-75 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["study guides", "exam preparation", "student support", "assessment", "learning strategies"],
    prompt: `Act as a learning strategist specializing in exam preparation.

Develop a comprehensive study guide for my upcoming exam:

1. Content Organization:
   - Topics grouped by theme or unit
   - Key concepts with definitions
   - Essential formulas, theories, or frameworks
   - Concept maps showing relationships

2. Practice Components:
   - 10 sample questions with detailed answers
   - Problem-solving strategies and worked examples
   - Common misconceptions and how to avoid them

3. Study Strategies:
   - Recommended study schedule (2-week timeline)
   - Active study techniques for different content types
   - Self-testing methods
   - Group study suggestions

4. Exam Strategies:
   - Time management tips for the exam
   - How to approach different question types
   - What to do if stuck

5. Resources:
   - Priority ranking of materials to review
   - Office hours topics to discuss
   - Additional practice resources

Exam coverage: [Topics and chapters]
Exam format: [Question types and weights]
Course level: [Undergraduate/Graduate]`
  },
  {
    title: "Design Peer Review Process",
    desc: "Implement structured peer feedback systems that improve student work and develop critical evaluation skills.",
    category: "teaching",
    attachments: ["Draft assignment.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["writing-intensive", "general"],
    timeEstimate: "45-60 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["peer review", "feedback", "peer learning", "writing", "evaluation skills"],
    prompt: `Act as a peer learning specialist with expertise in peer review pedagogy.

Create a structured peer review process for my assignment:

1. Preparation Phase:
   - Training students to give constructive feedback
   - Exemplar reviews to model
   - Establishing norms and expectations

2. Review Structure:
   - Specific questions/criteria for reviewers (6-8 items)
   - Balance of praise and constructive criticism requirements
   - Quantitative ratings and qualitative comments

3. Review Process:
   - Timeline for drafts and reviews
   - Anonymous vs. attributed feedback decision
   - Number of reviews per student
   - Platform/method for conducting reviews

4. Post-Review:
   - How students respond to feedback
   - Revision requirements and documentation
   - Reflection on feedback received and given

5. Assessment:
   - How to grade the peer review participation
   - Quality criteria for feedback
   - Weight in overall assignment grade

Assignment type: [Description of work being reviewed]
Class size: [Number of students]
Timeline available: [Days for review process]`
  },
  {
    title: "Build Concept Inventory Assessment",
    desc: "Create diagnostic assessments to identify and address student misconceptions in your discipline.",
    category: "teaching",
    attachments: ["Course concepts list.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["STEM", "general"],
    timeEstimate: "90-120 minutes",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["concept inventory", "misconceptions", "diagnostic assessment", "conceptual understanding", "pre-post testing"],
    prompt: `Act as an assessment specialist in conceptual understanding and misconception diagnosis.

Develop a concept inventory assessment for my course:

1. Concept Identification:
   - List 10-15 core concepts that students struggle with
   - Common misconceptions for each concept
   - Prerequisites and relationships between concepts

2. Question Design:
   - 2-3 questions per concept
   - Distractors based on known misconceptions
   - Mix of question formats (multiple choice, two-tier, ranking)

3. Implementation Plan:
   - When to administer (pre, mid, post)
   - Time required for completion
   - Individual vs. group administration

4. Analysis Framework:
   - How to identify patterns in responses
   - Connecting misconceptions to instruction
   - Tracking conceptual change over time

5. Response Strategies:
   - Targeted interventions for common misconceptions
   - Just-in-time teaching approaches
   - Peer instruction techniques

Course: [Subject and level]
Key topics: [List main conceptual areas]
Student background: [Prerequisites and typical preparation]`
  },
  {
    title: "Write Inclusive Syllabus Language",
    desc: "Craft welcoming, equity-minded syllabus statements that support diverse learners and create inclusive environments.",
    category: "teaching",
    attachments: ["Current syllabus.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "45-60 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["inclusive teaching", "syllabus design", "equity", "diversity", "accessibility", "belonging"],
    prompt: `Act as an inclusive teaching specialist focused on equity in higher education.

Help me write inclusive syllabus components that welcome all learners:

1. Diversity Statement:
   - Acknowledgment of diverse backgrounds and perspectives
   - Commitment to inclusive excellence
   - How diversity enriches learning

2. Accommodation Statement:
   - Beyond standard disability services language
   - Flexibility for various life circumstances
   - Invitation for individual conversations

3. Basic Needs Statement:
   - Resources for food, housing, mental health
   - Recognition of challenges students face
   - Support without judgment

4. Name and Pronoun Policy:
   - Respect for chosen names and pronouns
   - How to communicate preferences
   - Creating inclusive introductions

5. Inclusive Policies:
   - Flexible attendance considering various circumstances
   - Technology and resource equity considerations
   - Religious and cultural observance accommodations

6. Learning Community Expectations:
   - Respectful dialogue across differences
   - Brave space vs. safe space framework
   - Shared responsibility for inclusion

Course context: [Field, level, typical enrollment]
Institutional resources: [Available support services]`
  },
  {
    title: "Design Flipped Classroom Module",
    desc: "Transform traditional lectures into active learning experiences with pre-class preparation and in-class application.",
    category: "teaching",
    attachments: ["Topic outline.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["flipped classroom", "blended learning", "active learning", "video lectures", "pre-class preparation"],
    prompt: `Act as a flipped classroom design expert specializing in active learning.

Design a complete flipped classroom module:

1. Pre-Class Components:
   - Video lectures (outline 2-3 videos, 5-7 minutes each)
   - Key points to cover in each video
   - Interactive elements (embedded questions, pauses for reflection)
   - Required readings with guiding questions
   - Pre-class quiz or worksheet

2. In-Class Activities:
   - Opening Q&A or misconception check (10 min)
   - Application activity #1 (20 min)
   - Application activity #2 (20 min)
   - Synthesis and wrap-up (10 min)

3. Post-Class Components:
   - Reflection assignment
   - Extension problems or readings
   - Preparation for next module

4. Assessment Strategy:
   - How to ensure pre-class preparation
   - Formative assessment during class
   - Connecting to summative assessments

5. Troubleshooting:
   - What if students don't prepare?
   - Technology backup plans
   - Time management strategies

Topic: [Module subject]
Class duration: [Length of in-person session]
Student level: [Year and background]`
  },
  {
    title: "Generate Feedback Comments Bank",
    desc: "Create reusable, constructive feedback phrases that save time while providing meaningful guidance to students.",
    category: "teaching",
    attachments: ["Common student errors.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-75 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["feedback", "grading efficiency", "student guidance", "constructive criticism", "writing comments"],
    prompt: `Act as a feedback specialist focusing on constructive, growth-oriented comments.

Create a comprehensive feedback comment bank:

1. Praise Comments (10 examples):
   - Specific acknowledgment of strengths
   - Recognition of improvement
   - Encouragement for risk-taking

2. Constructive Criticism (15 examples):
   - Areas for improvement with specific suggestions
   - Common writing issues
   - Analytical and critical thinking gaps
   - Research and evidence problems

3. Question Prompts (10 examples):
   - Questions that push thinking deeper
   - Clarification requests
   - Connection-making prompts

4. Resource Directions (8 examples):
   - Links to helpful resources
   - Suggestions for skill development
   - Office hours invitations for specific issues

5. Organization by Category:
   - Thesis/argument feedback
   - Evidence and support feedback
   - Structure and organization feedback
   - Style and mechanics feedback
   - Critical thinking feedback

Assignment type: [Type of work you're grading]
Common issues: [List frequent problems you see]
Course level: [Undergraduate/Graduate]`
  },
  {
    title: "Plan Experiential Learning Activity",
    desc: "Design hands-on learning experiences that connect classroom theory to real-world practice.",
    category: "teaching",
    attachments: ["Learning objectives.pdf", "Available resources.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "75-90 minutes",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["experiential learning", "hands-on activities", "real-world application", "field work", "practical learning"],
    prompt: `Act as an experiential learning designer specializing in high-impact practices.

Design a comprehensive experiential learning activity:

1. Experience Design:
   - Nature of hands-on activity (simulation, field work, lab, community engagement)
   - Learning objectives addressed
   - Duration and logistics
   - Safety and ethical considerations

2. Preparation Phase:
   - Knowledge/skills students need beforehand
   - Briefing materials and expectations
   - Group formation and role assignments
   - Required materials or equipment

3. During the Experience:
   - Facilitation approach (guide, observe, participate)
   - Data collection or observation requirements
   - Reflection prompts during activity
   - Troubleshooting common issues

4. Debriefing Process:
   - Structured reflection questions
   - Connection to course concepts
   - Lessons learned discussion
   - Transfer to other contexts

5. Assessment:
   - Reflection paper or presentation requirements
   - Evaluation criteria
   - Connection to course grades

Activity concept: [Describe your experiential idea]
Resources available: [Budget, location, equipment]
Class size and level: [Number of students, year]`
  },
  {
    title: "Create Learning Contract Template",
    desc: "Develop individualized learning agreements that empower student agency and accommodate diverse learning paths.",
    category: "teaching",
    attachments: ["Course objectives.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-75 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["learning contracts", "student agency", "individualized learning", "self-directed learning", "flexibility"],
    prompt: `Act as a self-directed learning specialist with expertise in learning contracts.

Create a comprehensive learning contract template:

1. Contract Components:
   - Learning objectives (student-generated and course-required)
   - Learning strategies and resources
   - Evidence of learning (products/demonstrations)
   - Evaluation criteria and standards
   - Timeline with milestones

2. Negotiation Process:
   - Initial proposal guidelines
   - Instructor feedback points
   - Revision opportunities
   - Final approval criteria

3. Flexibility Options:
   - Core requirements vs. negotiable elements
   - Different pathways for different goals
   - Accommodation for various learning styles
   - Options for going beyond minimum requirements

4. Monitoring Structure:
   - Check-in schedule
   - Progress indicators
   - Modification procedures
   - Support resources

5. Template Sections:
   - Student information and goals
   - Learning objectives table
   - Activities and resources plan
   - Assessment agreement
   - Signatures and dates

Course: [Name and level]
Flexibility level: [How much can be negotiated]
Student level: [Undergraduate/Graduate]`
  },
  {
    title: "Develop Metacognitive Reflection Prompts",
    desc: "Guide students in developing self-awareness about their learning processes and strategies.",
    category: "teaching",
    attachments: ["Assignment schedule.pdf"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "45-60 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["metacognition", "reflection", "self-regulated learning", "learning strategies", "student awareness"],
    prompt: `Act as a learning sciences expert specializing in metacognition and self-regulated learning.

Create metacognitive reflection prompts for my course:

1. Pre-Learning Reflections (5 prompts):
   - Activating prior knowledge
   - Setting learning goals
   - Identifying challenges
   - Planning strategies

2. During-Learning Reflections (5 prompts):
   - Monitoring comprehension
   - Adjusting strategies
   - Identifying confusion
   - Seeking help appropriately

3. Post-Learning Reflections (5 prompts):
   - Evaluating understanding
   - Analyzing what worked/didn't work
   - Identifying growth
   - Planning future learning

4. Exam Preparation Reflections (5 prompts):
   - Study strategy planning
   - Time management
   - Anxiety management
   - Post-exam analysis

5. Implementation Plan:
   - When to use each type
   - Format options (journal, discussion, survey)
   - How to grade/respond
   - Building reflection habits

Course context: [Subject and level]
Student experience with reflection: [New or experienced]
Time available: [Frequency of reflections]`
  },
  {
    title: "Design Authentic Assessment Task",
    desc: "Create real-world assessment tasks that measure complex skills and prepare students for professional practice.",
    category: "teaching",
    attachments: ["Industry examples.pdf", "Program outcomes.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["professional programs", "general"],
    timeEstimate: "90-120 minutes",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["authentic assessment", "real-world application", "professional preparation", "performance tasks", "industry relevance"],
    prompt: `Act as an authentic assessment expert with industry connection experience.

Design an authentic assessment that mirrors professional practice:

1. Task Design:
   - Real-world scenario or problem
   - Authentic audience and purpose
   - Professional constraints and resources
   - Multiple valid approaches/solutions

2. Performance Criteria:
   - Industry-relevant standards
   - Process and product evaluation
   - Professional skills demonstrated
   - Quality indicators from the field

3. Scaffolding:
   - Breaking complex task into stages
   - Skill-building components
   - Practice with feedback
   - Examples from professionals

4. Resources and Constraints:
   - Tools used in professional practice
   - Realistic timeframes
   - Collaboration requirements
   - Ethical considerations

5. Evaluation Method:
   - Authentic evaluation methods (portfolio, presentation, demonstration)
   - Industry professional involvement (if possible)
   - Self and peer evaluation components
   - Reflection on professional development

Field/Discipline: [Your subject area]
Professional context: [Industry or field connection]
Student level: [Year and program]`
  },
  {
    title: "Build Classroom Community Plan",
    desc: "Foster inclusive learning communities that support collaboration, belonging, and academic success.",
    category: "teaching",
    attachments: ["Class roster.xlsx"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "60-75 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["community building", "classroom climate", "belonging", "collaboration", "inclusive environment"],
    prompt: `Act as a community building specialist in higher education.

Create a comprehensive plan for building classroom community:

1. First Day/Week Activities:
   - Inclusive ice-breakers (3 options)
   - Name learning strategies
   - Establishing class norms together
   - Creating shared goals

2. Ongoing Community Building:
   - Weekly connection activities (5 quick options)
   - Collaborative learning structures
   - Celebration and recognition practices
   - Informal interaction opportunities

3. Digital Community (if applicable):
   - Online spaces for connection
   - Digital collaboration tools
   - Virtual office hours format
   - Asynchronous community building

4. Inclusive Practices:
   - Honoring diverse backgrounds
   - Multiple participation modes
   - Addressing microaggressions
   - Supporting struggling students

5. Assessment of Community:
   - Indicators of healthy community
   - Mid-semester check-in methods
   - Addressing community challenges
   - End-of-term reflection

Course format: [In-person/Online/Hybrid]
Class size: [Number of students]
Meeting frequency: [Schedule]
Student demographics: [What you know about diversity]`
  },
  {
    title: "Create Multimodal Assignment Options",
    desc: "Design assignments that allow students to demonstrate learning through various media and formats.",
    category: "teaching",
    attachments: ["Traditional assignment.doc"],
    academicLevel: ["undergraduate", "graduate"],
    discipline: ["general"],
    timeEstimate: "75-90 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["multimodal assignments", "diverse formats", "student choice", "creative expression", "alternative assessment"],
    prompt: `Act as a multimodal composition expert specializing in diverse assessment formats.

Transform my traditional assignment into multimodal options:

1. Traditional Academic Options:
   - Research paper (standard)
   - Literature review
   - Case study analysis

2. Creative/Visual Options:
   - Infographic with research brief
   - Video essay or documentary
   - Podcast episode with transcript
   - Digital storytelling project
   - Data visualization with analysis

3. Interactive/Digital Options:
   - Website or blog series
   - Interactive timeline or map
   - Social media campaign (simulated)
   - Digital portfolio

4. Performance/Presentation Options:
   - Conference-style presentation
   - Teaching demonstration
   - Debate or panel discussion
   - PechaKucha or Ignite talk

5. Equivalency Framework:
   - How to ensure equal rigor
   - Evaluation criteria across formats
   - Required elements for all options
   - Workload balance

Original assignment: [Describe current assignment]
Learning objectives: [What students should demonstrate]
Technical support available: [Resources and training]`
  },

  // --- Research & Scholarship (25 prompts) ---
  {
    title: "Design Literature Review Strategy",
    desc: "Create a systematic approach to identify, evaluate, and synthesize scholarly literature for your research.",
    category: "research",
    attachments: ["Research question.doc", "Initial sources.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["literature review", "research methodology", "systematic review", "scholarly sources", "synthesis"],
    prompt: `Act as a research methodology expert specializing in systematic literature reviews.

Develop a comprehensive literature review strategy for my research:

1. Search Strategy:
   - 5-7 relevant databases for my field
   - Keywords and Boolean search strings
   - Inclusion/exclusion criteria
   - Date ranges and publication types

2. Organization System:
   - Citation management approach
   - Coding scheme for themes
   - Note-taking template
   - Synthesis matrix structure

3. Critical Analysis Framework:
   - Questions for evaluating each source
   - Identifying methodological strengths/weaknesses
   - Tracking theoretical frameworks
   - Noting gaps and contradictions

4. Synthesis Approach:
   - Thematic organization structure
   - Chronological development tracking
   - Theoretical framework integration
   - Identifying research gaps

5. Writing Plan:
   - Section outline with word counts
   - Integration of sources per section
   - Balance of summary vs. critical analysis
   - Connection to your research question

Research topic: [Your research area]
Discipline: [Field of study]
Type of review: [Systematic, scoping, narrative]
Target length: [Word/page count]`
  },
  {
    title: "Write Compelling Grant Proposal",
    desc: "Craft persuasive funding proposals with clear objectives, methodology, and impact statements.",
    category: "research",
    attachments: ["RFP guidelines.pdf", "Budget template.xlsx"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["grant writing", "funding proposals", "research funding", "project management", "budget development"],
    prompt: `Act as a grant writing expert with a track record of successful funding.

Help me write a compelling grant proposal:

1. Executive Summary:
   - Hook that captures urgency/importance
   - Clear problem statement
   - Proposed solution overview
   - Expected impact and outcomes

2. Background and Significance:
   - Literature review structure
   - Gap analysis
   - Theoretical framework
   - Innovation and contribution

3. Methodology:
   - Research design justification
   - Detailed methods and timeline
   - Data collection and analysis plan
   - Potential challenges and solutions

4. Evaluation Plan:
   - Success metrics and indicators
   - Assessment timeline
   - Dissemination strategy
   - Sustainability plan

5. Budget Narrative:
   - Justification for each item
   - Cost-effectiveness argument
   - Institutional support leverage
   - Alternative funding considerations

Funding agency: [Name and type]
Grant program: [Specific opportunity]
Amount requested: [Budget range]
Project duration: [Timeline]
Competition level: [Context about competitiveness]`
  },
  {
    title: "Develop Research Question Framework",
    desc: "Transform broad interests into focused, researchable questions using established frameworks.",
    category: "research",
    attachments: ["Initial ideas.doc"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "60-90 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["research questions", "research design", "problem formulation", "methodology", "theoretical framework"],
    prompt: `Act as a research design expert specializing in question formulation.

Help me develop strong research questions:

1. Problem Identification:
   - What phenomenon needs explanation?
   - Why does this matter to the field?
   - What's the knowledge gap?
   - Who benefits from this research?

2. Question Development:
   - Generate 5 potential research questions
   - Apply PICO/SPIDER/FINER criteria (as appropriate)
   - Ensure questions are:
     - Specific and focused
     - Measurable/Observable
     - Achievable with available resources
     - Relevant to theory and practice
     - Ethical and feasible

3. Theoretical Framing:
   - Connect to existing theories
   - Identify variables and relationships
   - Clarify assumptions and limitations
   - Position within research paradigm

4. Sub-questions:
   - Break main question into components
   - Identify prerequisite questions
   - Determine sequence of inquiry

5. Refinement Process:
   - Test with different methodologies
   - Consider scope adjustments
   - Anticipate reviewer critiques

Research area: [Your topic]
Methodology preference: [Qual/Quant/Mixed]
Career stage: [Where this fits in your research agenda]`
  },
  {
    title: "Create Data Management Plan",
    desc: "Develop comprehensive strategies for collecting, organizing, storing, and sharing research data.",
    category: "research",
    attachments: ["Project overview.doc", "IRB protocol.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["data management", "research data", "data sharing", "compliance", "data preservation"],
    prompt: `Act as a research data management specialist familiar with funding agency requirements.

Create a comprehensive data management plan:

1. Data Description:
   - Types of data (quant/qual, primary/secondary)
   - File formats and naming conventions
   - Estimated volume and growth
   - Metadata standards

2. Collection and Processing:
   - Collection methods and tools
   - Quality assurance procedures
   - Processing and cleaning protocols
   - Version control strategy

3. Storage and Backup:
   - Storage locations and redundancy
   - Backup frequency and methods
   - Security measures for sensitive data
   - Access controls and authentication

4. Sharing and Preservation:
   - Data sharing timeline and embargo periods
   - Repository selection criteria
   - Licensing and intellectual property
   - Long-term preservation plan

5. Compliance and Ethics:
   - IRB/Ethics requirements
   - Privacy and confidentiality measures
   - Retention and destruction schedules
   - Documentation standards

Research type: [Study design]
Data sensitivity: [Public/Restricted/Confidential]
Funding requirements: [Agency-specific needs]
Collaboration: [Solo/Team/Multi-institution]`
  },
  {
    title: "Draft Manuscript Introduction Section",
    desc: "Write compelling introductions that establish significance, review literature, and present clear objectives.",
    category: "research",
    attachments: ["Abstract.doc", "Key literature.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["academic writing", "manuscript writing", "introduction sections", "literature review", "scientific communication"],
    prompt: `Act as an academic writing expert specializing in scientific manuscripts.

Help me write a strong introduction section:

1. Opening Hook (1 paragraph):
   - Start with broad significance
   - Current state of knowledge
   - Why this matters now

2. Background (2-3 paragraphs):
   - Key concepts and definitions
   - Theoretical framework
   - Previous research summary
   - Progressive narrowing of focus

3. Gap/Problem Statement (1 paragraph):
   - What's missing or contradictory
   - Why current approaches fall short
   - Significance of addressing this gap

4. Research Objectives (1 paragraph):
   - Clear statement of purpose
   - Specific aims or hypotheses
   - Scope and boundaries
   - Innovation and contribution

5. Overview (1 paragraph):
   - Brief methods preview
   - Paper organization
   - Key findings preview (if appropriate)

Journal target: [Name and impact factor]
Word limit: [Introduction length]
Field: [Discipline and subfield]
Key message: [Main contribution]`
  },
  {
    title: "Design Mixed Methods Research",
    desc: "Integrate quantitative and qualitative approaches for comprehensive research design.",
    category: "research",
    attachments: ["Research objectives.doc"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["social sciences", "education", "health sciences"],
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["mixed methods", "research design", "qualitative research", "quantitative research", "integration strategies"],
    prompt: `Act as a mixed methods research expert familiar with integration strategies.

Design a mixed methods study for my research:

1. Design Selection:
   - Convergent, explanatory, or exploratory sequential?
   - Timing of qual and quant components
   - Priority/weight of each method
   - Integration points

2. Quantitative Component:
   - Research questions suited to quant
   - Sampling strategy and size
   - Data collection instruments
   - Analysis plan and software

3. Qualitative Component:
   - Research questions suited to qual
   - Sampling approach and criteria
   - Data collection methods
   - Analysis approach and coding

4. Integration Strategy:
   - How findings will be merged/compared
   - Joint displays or matrices
   - Meta-inferences development
   - Handling divergent findings

5. Quality Criteria:
   - Validity/trustworthiness strategies
   - Legitimation approaches
   - Triangulation methods
   - Addressing paradigm tensions

Research topic: [Your study focus]
Resources: [Time, budget, expertise]
Philosophical stance: [Pragmatist, transformative, etc.]
Publication goals: [Journal preferences]`
  },
  {
    title: "Analyze Qualitative Data Systematically",
    desc: "Develop coding schemes and analysis strategies for qualitative research data.",
    category: "research",
    attachments: ["Interview transcripts.doc", "Research questions.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["social sciences", "education", "humanities"],
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["qualitative analysis", "coding", "thematic analysis", "data analysis", "research methodology"],
    prompt: `Act as a qualitative research methodologist with expertise in various analytical approaches.

Guide me through systematic qualitative analysis:

1. Preparation Phase:
   - Data organization strategy
   - Transcription decisions and conventions
   - Software selection (NVivo, ATLAS.ti, etc.)
   - Analytical memo structure

2. Coding Strategy:
   - Inductive vs. deductive approach
   - First cycle coding methods (descriptive, in vivo, process)
   - Second cycle coding (pattern, focused, axial)
   - Codebook development and definitions

3. Analysis Approach:
   - Thematic, content, or narrative analysis?
   - Constant comparison techniques
   - Negative case analysis
   - Theoretical saturation indicators

4. Interpretation Framework:
   - Moving from codes to themes/categories
   - Building conceptual models
   - Connecting to theoretical frameworks
   - Addressing researcher reflexivity

5. Validation Strategies:
   - Member checking approach
   - Peer debriefing process
   - Audit trail documentation
   - Triangulation methods

Data type: [Interviews, observations, documents]
Methodology: [Grounded theory, phenomenology, etc.]
Sample size: [Number of participants/documents]
Timeline: [Analysis deadline]`
  },
  {
    title: "Write Effective Peer Review",
    desc: "Provide constructive, thorough peer reviews that improve manuscripts and advance scholarly dialogue.",
    category: "research",
    attachments: ["Manuscript to review.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "2-4 hours",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["peer review", "scholarly communication", "manuscript evaluation", "constructive feedback", "academic publishing"],
    prompt: `Act as an experienced peer reviewer familiar with publication standards.

Structure a comprehensive peer review:

1. Summary (1 paragraph):
   - Main contribution of the paper
   - Strengths of the work
   - Overall recommendation with justification

2. Major Concerns:
   - Conceptual or theoretical issues
   - Methodological problems
   - Analysis or interpretation questions
   - Missing literature or context
   - Scope or framing issues

3. Minor Points:
   - Specific paragraph or sentence issues
   - Figure and table improvements
   - Citation errors or gaps
   - Clarity and organization suggestions

4. Constructive Suggestions:
   - How to address each concern
   - Additional analyses to consider
   - Resources that might help
   - Alternative interpretations

5. Comments to Editor (confidential):
   - Publication recommendation
   - Significance assessment
   - Any ethical concerns
   - Reviewer expertise limitations

Paper focus: [Topic and methodology]
Journal type: [Prestige and audience]
Review timeline: [Deadline]
Your expertise: [Relevant areas]`
  },
  {
    title: "Develop Conference Presentation",
    desc: "Transform research into engaging conference talks with clear narratives and impactful visuals.",
    category: "research",
    attachments: ["Research paper.pdf", "Conference guidelines.doc"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "2-3 hours",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["conference presentations", "research communication", "public speaking", "slide design", "academic presentations"],
    prompt: `Act as a conference presentation coach with expertise in academic communication.

Design an effective conference presentation:

1. Narrative Structure (15-20 min talk):
   - Hook/Opening (1 min): Grab attention
   - Context/Background (2-3 min): Why this matters
   - Methods (3-4 min): What you did
   - Results (5-6 min): What you found
   - Discussion (3-4 min): What it means
   - Conclusions (1-2 min): Take-home message

2. Slide Design (12-15 slides):
   - Title slide with contact info
   - Outline or roadmap
   - Visual-heavy content slides
   - Data visualization best practices
   - Minimal text per slide
   - Thank you with questions prompt

3. Delivery Strategies:
   - Opening and closing memorized
   - Transition phrases between sections
   - Handling complex data verbally
   - Audience engagement techniques
   - Time management tactics

4. Q&A Preparation:
   - Anticipate 5 likely questions
   - Prepare backup slides
   - "That's interesting, we're exploring..." phrases
   - Handling criticism gracefully

Conference type: [National/International, field]
Audience: [Specialists/Interdisciplinary]
Time limit: [Presentation length]
Technology: [Available equipment]`
  },
  {
    title: "Create Research Poster Design",
    desc: "Design academic posters that effectively communicate research findings in visual format.",
    category: "research",
    attachments: ["Research summary.doc", "Figures and tables.pdf"],
    academicLevel: ["undergraduate", "graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "3-4 hours",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["research posters", "visual communication", "conference posters", "design", "research presentation"],
    prompt: `Act as a scientific communication designer specializing in research posters.

Design an effective research poster:

1. Layout Structure:
   - Title banner with authors and affiliations
   - Section organization (columns or blocks)
   - Visual hierarchy and flow
   - White space utilization
   - Color scheme selection

2. Content Sections:
   - Introduction (brief background and objectives)
   - Methods (visual flowchart or bullets)
   - Results (2-3 key figures/tables)
   - Conclusions (bullet points)
   - References (select 5-7 key citations)
   - Acknowledgments and contact

3. Visual Elements:
   - High-impact figures and graphs
   - Consistent design language
   - Icons and infographics
   - Photo or illustration placement
   - QR code for full paper/materials

4. Text Guidelines:
   - Font sizes (title: 85pt, headers: 36pt, body: 24pt minimum)
   - Bullet points over paragraphs
   - Active voice and concise language
   - Technical terms defined

5. Presentation Tips:
   - 2-minute elevator pitch
   - Pointer/gesture strategies
   - Handout preparation
   - Business card availability

Poster size: [Dimensions]
Conference type: [Field and formality]
Printing budget: [Color/Size constraints]
Software available: [PowerPoint, Illustrator, etc.]`
  },
  {
    title: "Establish Research Collaboration",
    desc: "Develop strategies for initiating and managing productive research partnerships.",
    category: "research",
    attachments: ["Research interests.doc", "Potential collaborators.xlsx"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "60-90 minutes",
    complexity: "intermediate",
    collaborationType: "collaborative",
    tags: ["research collaboration", "partnerships", "interdisciplinary research", "networking", "team building"],
    prompt: `Act as a research collaboration specialist with experience in interdisciplinary partnerships.

Develop a collaboration strategy:

1. Partner Identification:
   - Complementary expertise needed
   - Search strategies (conferences, citations, networks)
   - Evaluating potential fit
   - Initial contact templates

2. Collaboration Agreement:
   - Roles and responsibilities matrix
   - Authorship agreements
   - Timeline and milestones
   - Communication protocols
   - Conflict resolution processes

3. Project Management:
   - Meeting schedules and agendas
   - Document sharing systems
   - Version control strategies
   - Progress tracking methods
   - Decision-making processes

4. Resource Management:
   - Funding responsibilities
   - Equipment and facility sharing
   - Student/staff involvement
   - Intellectual property agreements

5. Relationship Maintenance:
   - Regular check-ins structure
   - Celebrating milestones
   - Addressing challenges
   - Planning future projects
   - Professional development opportunities

Research area: [Your field and project]
Collaboration type: [Local/International, interdisciplinary]
Career stage: [Your position]
Resources available: [Funding, time]`
  },
  {
    title: "Navigate Journal Submission Process",
    desc: "Master the manuscript submission process from journal selection to final acceptance.",
    category: "research",
    attachments: ["Manuscript draft.pdf", "Target journals.doc"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["journal submission", "academic publishing", "peer review process", "manuscript revision", "publication strategy"],
    prompt: `Act as a publication strategist with editorial board experience.

Guide me through journal submission:

1. Journal Selection:
   - Fit assessment criteria
   - Impact factor vs. audience reach
   - Open access considerations
   - Submission to publication timeline
   - Simultaneous submission strategy

2. Submission Preparation:
   - Cover letter template with key points
   - Suggested reviewers and exclusions
   - Supplementary materials organization
   - ORCID and author information
   - Conflict of interest statements

3. Manuscript Formatting:
   - Abstract optimization
   - Keywords selection
   - Reference style conversion
   - Figure and table preparation
   - Word count management

4. Response to Reviewers:
   - Response letter structure
   - Point-by-point response template
   - Disagreeing professionally
   - Tracking changes effectively
   - Timeline management

5. Post-Acceptance:
   - Proof correction process
   - Copyright and licensing
   - Promotion strategy
   - Metrics tracking
   - Dataset and code sharing

Manuscript topic: [Research area]
Target journal tier: [Top tier, specialty, etc.]
Previous rejections: [If any]
Timeline needs: [Tenure, grant, etc.]`
  },
  {
    title: "Design Research Survey Instrument",
    desc: "Create valid, reliable survey instruments for data collection in social science research.",
    category: "research",
    attachments: ["Research objectives.doc", "Target population.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["social sciences", "education", "psychology"],
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["survey design", "questionnaire development", "psychometrics", "data collection", "validity", "reliability"],
    prompt: `Act as a survey methodology expert with psychometric expertise.

Design a comprehensive survey instrument:

1. Construct Definition:
   - Operational definitions
   - Dimensions and subdimensions
   - Theoretical grounding
   - Related constructs

2. Item Development:
   - Question types (Likert, semantic differential, ranking)
   - Item pool generation (3-4x final number)
   - Response scale decisions
   - Reverse-coded items
   - Attention check questions

3. Survey Structure:
   - Introduction and consent
   - Question ordering logic
   - Section transitions
   - Demographics placement
   - Thank you and follow-up

4. Validity and Reliability:
   - Content validity strategies
   - Pilot testing plan
   - Reliability assessment methods
   - Factor analysis preparation
   - Convergent/discriminant validity

5. Implementation:
   - Platform selection (Qualtrics, etc.)
   - Mobile optimization
   - Completion time estimation
   - Incentive structure
   - Response rate strategies

Research topic: [Area of study]
Sample size target: [Number needed]
Population: [Who you're surveying]
Analysis plan: [Statistical approaches]`
  },
  {
    title: "Conduct Systematic Review Protocol",
    desc: "Develop rigorous protocols for systematic reviews following PRISMA guidelines.",
    category: "research",
    attachments: ["Initial search.doc"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["medicine", "health sciences", "education", "social sciences"],
    timeEstimate: "4-6 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["systematic review", "PRISMA", "meta-analysis", "evidence synthesis", "research protocol"],
    prompt: `Act as a systematic review specialist familiar with PRISMA and Cochrane standards.

Create a systematic review protocol:

1. Review Question:
   - PICO/PICOS formulation
   - Objectives and rationale
   - Type of review (effectiveness, diagnostic, etc.)
   - Protocol registration (PROSPERO)

2. Search Strategy:
   - Databases to search (minimum 3)
   - Search terms and combinations
   - Grey literature sources
   - Hand-searching plans
   - Date and language limits

3. Selection Criteria:
   - Inclusion criteria (detailed)
   - Exclusion criteria (detailed)
   - Screening process (title/abstract, full text)
   - Reviewer agreement procedures
   - Conflict resolution

4. Data Extraction:
   - Extraction form development
   - Variables to collect
   - Handling missing data
   - Quality assessment tools
   - Risk of bias evaluation

5. Synthesis Plan:
   - Meta-analysis feasibility
   - Statistical methods
   - Heterogeneity assessment
   - Subgroup analyses
   - Sensitivity analyses
   - GRADE assessment

Review topic: [Research question]
Timeline: [Completion deadline]
Team size: [Number of reviewers]
Registration: [PROSPERO status]`
  },
  {
    title: "Write Research Ethics Application",
    desc: "Prepare comprehensive IRB/ethics applications addressing all ethical considerations.",
    category: "research",
    attachments: ["Study protocol.doc", "Consent templates.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["research ethics", "IRB application", "human subjects", "informed consent", "ethical compliance"],
    prompt: `Act as a research ethics expert familiar with IRB requirements.

Prepare ethics application components:

1. Study Summary:
   - Purpose and significance
   - Research questions/hypotheses
   - Methodology overview
   - Timeline and locations

2. Participant Information:
   - Recruitment strategies
   - Inclusion/exclusion criteria
   - Sample size justification
   - Vulnerable populations considerations
   - Compensation/incentives

3. Risk-Benefit Analysis:
   - Potential risks (physical, psychological, social, economic)
   - Risk minimization strategies
   - Direct and indirect benefits
   - Risk-benefit ratio justification

4. Informed Consent:
   - Consent process description
   - Information sheet content
   - Capacity assessment (if needed)
   - Withdrawal procedures
   - Ongoing consent verification

5. Data Protection:
   - Confidentiality measures
   - Anonymization procedures
   - Data storage security
   - Retention and disposal
   - Sharing and publication plans

Study type: [Observational, interventional, etc.]
Risk level: [Minimal, greater than minimal]
Population: [Adults, children, vulnerable groups]
Sensitivity: [Topic and data sensitivity]`
  },
  {
    title: "Develop Research Budget Justification",
    desc: "Create detailed budget narratives that justify research expenses and demonstrate value.",
    category: "research",
    attachments: ["Budget spreadsheet.xlsx", "Grant guidelines.pdf"],
    prompt: `Act as a research administration expert with grant budget experience.

Develop comprehensive budget justification:

1. Personnel:
   - PI effort justification
   - Co-I roles and effort
   - Research staff needs
   - Student support rationale
   - Effort distribution across years

2. Equipment and Supplies:
   - Major equipment necessity
   - Consumables estimation
   - Software and licenses
   - Cost comparisons/quotes
   - Sharing arrangements

3. Travel:
   - Conference participation justification
   - Fieldwork requirements
   - Collaboration meetings
   - Dissemination activities
   - Cost breakdown per trip

4. Other Direct Costs:
   - Publication fees
   - Participant incentives
   - Consultant justification
   - Subcontracts explanation
   - Core facility usage

5. Indirect Costs:
   - Institutional rate application
   - Cost sharing (if applicable)
   - Budget flexibility needs
   - Multi-year adjustments
   - Contingency planning

Total budget: [Amount requested]
Funding agency: [Specific program]
Project duration: [Years]
Institutional requirements: [Any specific needs]`
  },
  {
    title: "Analyze Bibliometric Impact",
    desc: "Evaluate research impact using bibliometric indicators and alternative metrics.",
    category: "research",
    attachments: ["Publication list.doc"],
    prompt: `Act as a bibliometric analyst with expertise in research evaluation.

Analyze research impact comprehensively:

1. Traditional Metrics:
   - H-index calculation and interpretation
   - Citation count analysis
   - Journal impact factors
   - Field-normalized citations
   - Collaboration indicators

2. Alternative Metrics:
   - Social media mentions
   - Policy document citations
   - Media coverage analysis
   - Download statistics
   - Online engagement metrics

3. Network Analysis:
   - Co-authorship patterns
   - Citation networks
   - Collaboration geography
   - Interdisciplinary reach
   - Research community position

4. Benchmark Comparisons:
   - Peer institution analysis
   - Field averages
   - Career stage expectations
   - Trending topics alignment
   - Emerging area identification

5. Impact Narrative:
   - Broader impacts statement
   - Societal relevance
   - Knowledge translation
   - Industry applications
   - Educational contributions

Evaluation purpose: [Tenure, grant, etc.]
Time period: [Years to analyze]
Field/Discipline: [For normalization]
Comparison group: [Peers to benchmark]`
  },
  {
    title: "Create Research Data Visualization",
    desc: "Design effective visualizations that clearly communicate complex research findings.",
    category: "research",
    attachments: ["Data file.csv", "Analysis results.doc"],
    prompt: `Act as a data visualization expert specializing in academic publications.

Design effective research visualizations:

1. Visualization Selection:
   - Match chart type to data type
   - Consider audience expertise
   - Balance complexity and clarity
   - Interactive vs. static needs
   - Color accessibility

2. Figure Components:
   - Clear, informative titles
   - Axis labels and units
   - Legend placement
   - Annotation strategies
   - Statistical indicators

3. Multi-Panel Figures:
   - Subplot organization
   - Consistent scaling
   - Visual flow logic
   - Labeling system
   - White space use

4. Best Practices:
   - Avoid chartjunk
   - Highlight key findings
   - Error bar inclusion
   - Sample size indication
   - Significance marking

5. Technical Specifications:
   - Resolution requirements (300+ dpi)
   - File format selection
   - Size constraints
   - Font legibility
   - Color mode (RGB/CMYK)

Data type: [What you're visualizing]
Key message: [Main finding to convey]
Target venue: [Journal, presentation, poster]
Software available: [R, Python, Excel, etc.]`
  },
  {
    title: "Manage Research Time Effectively",
    desc: "Develop strategies for balancing multiple research projects and meeting publication deadlines.",
    category: "research",
    attachments: ["Current projects.doc", "Deadline calendar.pdf"],
    prompt: `Act as a research productivity coach specializing in academic time management.

Create research time management strategy:

1. Project Prioritization:
   - Urgency-importance matrix
   - Career impact assessment
   - Collaboration commitments
   - Funding obligations
   - Publication pipeline

2. Weekly Research Blocks:
   - Deep work scheduling
   - Writing vs. analysis time
   - Reading/literature time
   - Meeting boundaries
   - Admin task batching

3. Manuscript Pipeline:
   - Simultaneous project staging
   - Submission timeline planning
   - Revision turnaround goals
   - Co-author coordination
   - Backup journal strategy

4. Productivity Systems:
   - Reference management workflow
   - Writing routine establishment
   - Pomodoro/time-blocking
   - Distraction management
   - Energy optimization

5. Progress Tracking:
   - Weekly goals setting
   - Monthly milestone review
   - Annual publication targets
   - Grant deadline management
   - Sabbatical planning

Current projects: [Number and stage]
Time available: [Hours per week for research]
Career stage: [Pre-tenure, etc.]
Other responsibilities: [Teaching, service load]`
  },
  {
    title: "Develop Interdisciplinary Research",
    desc: "Bridge disciplinary boundaries to create innovative interdisciplinary research proposals.",
    category: "research",
    attachments: ["Disciplinary backgrounds.doc"],
    prompt: `Act as an interdisciplinary research facilitator with expertise in boundary-spanning work.

Design interdisciplinary research approach:

1. Disciplinary Integration:
   - Identify complementary disciplines
   - Map conceptual overlaps
   - Terminology translation
   - Methodological synthesis
   - Theoretical framework integration

2. Team Composition:
   - Essential expertise areas
   - Role distribution
   - Communication strategies
   - Joint training needs
   - Leadership structure

3. Research Design:
   - Integrated research questions
   - Mixed methodologies
   - Joint data collection
   - Collaborative analysis
   - Synthesis strategies

4. Challenges and Solutions:
   - Publication venue selection
   - Peer review navigation
   - Promotion/tenure considerations
   - Funding source identification
   - Quality criteria negotiation

5. Impact Amplification:
   - Multiple audience targeting
   - Cross-field dissemination
   - Policy relevance
   - Industry applications
   - Educational integration

Primary discipline: [Your field]
Partner disciplines: [Potential collaborations]
Research problem: [Complex issue to address]
Resources: [Available support]`
  },
  {
    title: "Write Replication Study Proposal",
    desc: "Design rigorous replication studies that advance scientific knowledge and methods.",
    category: "research",
    attachments: ["Original study.pdf"],
    prompt: `Act as a replication research expert familiar with reproducibility standards.

Design a replication study:

1. Replication Type:
   - Direct, conceptual, or systematic?
   - Justification for approach
   - Original study limitations
   - Expected contributions

2. Methodological Decisions:
   - Sample size calculations
   - Power analysis
   - Materials acquisition/development
   - Protocol deviations rationale
   - Equivalence testing plans

3. Transparency Measures:
   - Preregistration components
   - Data sharing plan
   - Code availability
   - Materials repository
   - Analysis script preparation

4. Comparison Framework:
   - Effect size comparisons
   - Confidence interval overlap
   - Bayesian approaches
   - Meta-analytic integration
   - Heterogeneity exploration

5. Impact Strategy:
   - Original author engagement
   - Publication strategy
   - Negative results handling
   - Media communication
   - Field advancement narrative

Original study: [Citation and brief description]
Replication rationale: [Why this study?]
Resources available: [Budget, time, facilities]
Publication plan: [Target journals]`
  },
  {
    title: "Prepare Tenure Research Dossier",
    desc: "Compile and present research achievements effectively for tenure and promotion reviews.",
    category: "research",
    attachments: ["CV.pdf", "Publication list.doc"],
    prompt: `Act as a tenure preparation consultant with committee experience.

Prepare research dossier components:

1. Research Statement:
   - Past accomplishments narrative
   - Current projects status
   - Future research agenda
   - Funding trajectory
   - Impact articulation

2. Publication Analysis:
   - Quality indicators
   - Authorship roles explanation
   - Citation metrics
   - Journal prestige
   - Interdisciplinary reach

3. Grant Portfolio:
   - Funding history
   - Success rate context
   - Role in funded projects
   - Budget management
   - Future funding plans

4. Research Impact:
   - Scholar community influence
   - Policy/practice implications
   - Media coverage
   - Invited presentations
   - Editorial/review service

5. Mentorship Record:
   - Student research supervision
   - Postdoc mentoring
   - Student publications
   - Career placements
   - Diversity efforts

Institution type: [R1, Liberal arts, etc.]
Department expectations: [Specific requirements]
Timeline: [Submission deadline]
External reviewers: [How many needed]`
  },
  {
    title: "Develop Open Science Practices",
    desc: "Implement open science principles including preregistration, data sharing, and open access.",
    category: "research",
    attachments: ["Current research practices.doc"],
    prompt: `Act as an open science advocate with expertise in reproducible research.

Implement open science workflow:

1. Preregistration:
   - Platform selection (OSF, AsPredicted)
   - What to preregister
   - Level of detail
   - Embargo options
   - Updating procedures

2. Data Sharing:
   - Repository selection
   - Data preparation standards
   - Documentation requirements
   - Licensing decisions
   - Citation practices

3. Code and Materials:
   - Version control setup
   - Documentation standards
   - Computational reproducibility
   - Container/environment sharing
   - Licensing choices

4. Open Access Publishing:
   - Green vs. gold options
   - Preprint strategies
   - Embargo navigation
   - Rights retention
   - Cost management

5. Community Engagement:
   - Social media presence
   - Blog/website development
   - Collaboration platforms
   - Peer review participation
   - Science communication

Research type: [Field and methods]
Institutional support: [OA funds, repositories]
Career considerations: [Tenure implications]
Current practices: [What you're already doing]`
  },
  {
    title: "Respond to Major Revisions",
    desc: "Develop strategies for successfully addressing major revision requests from journals.",
    category: "research",
    attachments: ["Review letters.pdf", "Original manuscript.doc"],
    prompt: `Act as a manuscript revision specialist with editorial experience.

Plan major revision response:

1. Response Strategy:
   - Initial assessment and emotions
   - Revision timeline planning
   - Co-author coordination
   - New analysis requirements
   - Resource needs assessment

2. Response Letter Structure:
   - Thank you and overview
   - Point-by-point responses
   - Where changes appear
   - New analyses summary
   - Disagreement handling

3. Manuscript Changes:
   - Track changes organization
   - New section integration
   - Figure/table updates
   - Reference additions
   - Word count management

4. Additional Analyses:
   - Feasibility assessment
   - Alternative approaches
   - Limitation acknowledgments
   - Supplementary materials
   - Robustness checks

5. Resubmission Package:
   - Clean and marked versions
   - Response letter formatting
   - Supplementary updates
   - Cover letter revision
   - Co-author approval

Journal: [Name and impact]
Revision deadline: [Time available]
Major concerns: [Key issues raised]
Resources needed: [Data, expertise, time]`
  },
  {
    title: "Create Research Lab Manual",
    desc: "Develop comprehensive documentation for research lab operations and culture.",
    category: "research",
    attachments: ["Lab roster.xlsx", "Current procedures.doc"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["STEM", "general"],
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["lab management", "research operations", "team coordination", "documentation", "procedures"],
    prompt: `Act as a lab management consultant specializing in research operations.

Create comprehensive lab manual:

1. Lab Mission and Values:
   - Research philosophy
   - Diversity and inclusion commitment
   - Work-life balance expectations
   - Professional development support
   - Collaboration principles

2. Roles and Expectations:
   - PI responsibilities
   - Student expectations by level
   - Postdoc responsibilities
   - Staff roles
   - Authorship guidelines

3. Lab Procedures:
   - Meeting schedules and formats
   - Communication protocols
   - Data management requirements
   - Equipment use and booking
   - Safety procedures

4. Professional Development:
   - Conference participation
   - Skill development opportunities
   - Career planning support
   - Networking encouragement
   - Writing and presentation training

5. Resources and Support:
   - Funding opportunities
   - Mental health resources
   - Conflict resolution
   - Leave policies
   - Celebration traditions

Lab type: [Wet/dry, field, size]
Discipline: [Field of research]
Institution: [University type]
Current challenges: [Issues to address]`
  },

  // --- Service & Administration (25 prompts) ---
  {
    title: "Chair Effective Committee Meeting",
    desc: "Lead productive committee meetings that achieve objectives while respecting everyone's time.",
    category: "service",
    attachments: ["Committee charter.pdf", "Previous minutes.doc"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Administration",
    timeEstimate: "1-2 hours",
    complexity: "intermediate",
    collaborationType: "collaborative",
    tags: ["committee-leadership", "meeting-facilitation", "governance", "decision-making", "academic-service"],
    prompt: `Act as a meeting facilitation expert specializing in academic governance.

Plan and execute effective committee meetings:

1. Pre-Meeting Preparation:
   - Agenda creation with time allocations
   - Materials distribution timeline
   - Pre-reading expectations
   - Decision items vs. discussion items
   - Stakeholder input gathering

2. Meeting Structure:
   - Opening: goals and ground rules (5 min)
   - Updates and announcements (10 min)
   - Discussion items with facilitation (30 min)
   - Decision items with voting (15 min)
   - Action items and next steps (5 min)

3. Facilitation Techniques:
   - Encouraging participation from all
   - Managing dominant voices
   - Parking lot for off-topic items
   - Consensus building strategies
   - Conflict resolution approaches

4. Documentation:
   - Minutes template
   - Action item tracking
   - Decision recording
   - Follow-up communication
   - Repository organization

5. Virtual/Hybrid Considerations:
   - Technology setup
   - Engagement strategies
   - Voting procedures
   - Recording decisions
   - Inclusion practices

Committee type: [Curriculum, search, etc.]
Meeting frequency: [Weekly, monthly]
Committee size: [Number of members]
Key challenges: [Current issues]`
  },
  {
    title: "Write Program Assessment Report",
    desc: "Develop comprehensive assessment reports demonstrating program effectiveness and continuous improvement.",
    category: "service",
    attachments: ["Assessment data.xlsx", "Learning outcomes.pdf"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Assessment & Accreditation",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["program-assessment", "accreditation", "continuous-improvement", "data-analysis", "reporting"],
    prompt: `Act as an assessment specialist with accreditation experience.

Create program assessment report:

1. Executive Summary:
   - Key findings highlight
   - Major recommendations
   - Action items priority
   - Resource needs summary

2. Assessment Methods:
   - Data collection methods used
   - Sample sizes and response rates
   - Direct vs. indirect measures
   - Validity and reliability
   - Benchmarking approach

3. Results Analysis:
   - Learning outcome achievement
   - Trend analysis (3-5 years)
   - Comparison to benchmarks
   - Disaggregated data insights
   - Strengths and gaps

4. Continuous Improvement:
   - Closing the loop examples
   - Previous changes impact
   - Proposed improvements
   - Implementation timeline
   - Resource requirements

5. Appendices:
   - Raw data summaries
   - Assessment instruments
   - Curriculum maps
   - Stakeholder feedback
   - External reviewer comments

Program: [Degree and level]
Accreditation context: [Agency and timeline]
Data available: [Types and years]
Audience: [Internal/External]`
  },
  {
    title: "Develop Faculty Search Process",
    desc: "Design inclusive, efficient faculty search processes that attract diverse, excellent candidates.",
    category: "service",
    attachments: ["Position description.doc", "Department needs.pdf"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Human Resources",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["faculty-recruitment", "diversity-inclusion", "search-committee", "hiring-process", "equity"],
    prompt: `Act as a faculty search committee expert with diversity recruitment experience.

Design comprehensive search process:

1. Position Development:
   - Inclusive job description writing
   - Required vs. preferred qualifications
   - Diversity statement requirements
   - Salary range transparency
   - Growth potential emphasis

2. Recruitment Strategy:
   - Advertising placement plan
   - Diversity recruitment outlets
   - Network activation
   - Conference recruiting
   - Direct outreach strategies

3. Review Process:
   - Rubric development
   - Bias mitigation training
   - Review stages and cuts
   - Reference check protocols
   - Diversity tracking

4. Interview Planning:
   - Phone/video screen questions
   - Campus visit schedule
   - Inclusive interview practices
   - Teaching demonstration setup
   - Stakeholder involvement

5. Decision Making:
   - Evaluation criteria weighting
   - Committee deliberation process
   - Documentation requirements
   - Offer strategy
   - Backup plans

Position type: [Rank and field]
Timeline: [Start date needed]
Department context: [Size, needs, culture]
Diversity goals: [Specific targets or areas]`
  },
  {
    title: "Create Policy Recommendation Memo",
    desc: "Draft persuasive policy memos that clearly present issues and actionable recommendations.",
    category: "service",
    attachments: ["Background research.pdf", "Stakeholder input.doc"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Policy & Governance",
    timeEstimate: "1.5-2 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["policy-analysis", "governance", "memo-writing", "recommendations", "stakeholder-analysis"],
    prompt: `Act as a policy analyst with higher education governance expertise.

Draft policy recommendation memo:

1. Issue Framing:
   - Problem statement (concise)
   - Context and urgency
   - Stakeholders affected
   - Current policy gaps
   - Mandate for action

2. Analysis:
   - Options considered (3-4)
   - Pros and cons matrix
   - Evidence base
   - Peer institution practices
   - Risk assessment

3. Recommendation:
   - Proposed solution (clear, specific)
   - Implementation steps
   - Timeline with milestones
   - Resource requirements
   - Success metrics

4. Stakeholder Considerations:
   - Impact on different groups
   - Consultation process
   - Opposition anticipation
   - Communication plan
   - Change management

5. Appendices:
   - Detailed analysis
   - Cost-benefit breakdown
   - Legal considerations
   - Precedent examples
   - Draft policy language

Issue: [Policy topic]
Decision makers: [Who will read]
Timeline: [Decision deadline]
Political context: [Sensitivities]`
  },
  {
    title: "Conduct Program Review Process",
    desc: "Lead comprehensive academic program reviews evaluating quality, viability, and alignment.",
    category: "service",
    attachments: ["Self-study template.doc", "Review criteria.pdf"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Program Evaluation",
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["program-review", "evaluation", "quality-assurance", "assessment", "accreditation"],
    prompt: `Act as a program review coordinator with extensive evaluation experience.

Structure program review process:

1. Self-Study Development:
   - Data collection plan
   - Stakeholder survey design
   - SWOT analysis framework
   - Benchmark selection
   - Timeline creation

2. Review Criteria:
   - Mission alignment
   - Student success metrics
   - Faculty productivity
   - Resource efficiency
   - Market demand

3. External Review:
   - Reviewer selection criteria
   - Site visit agenda
   - Materials preparation
   - Stakeholder meeting schedule
   - Report expectations

4. Response and Action:
   - Findings response template
   - Action plan development
   - Resource request justification
   - Timeline for improvements
   - Follow-up procedures

5. Documentation:
   - Report structure
   - Evidence organization
   - Recommendation priorities
   - Communication strategy
   - Archive system

Program: [Name and level]
Review cycle: [Years since last review]
Institutional context: [Priorities and constraints]
External requirements: [Accreditation, state]`
  },
  {
    title: "Manage Academic Budget Planning",
    desc: "Develop transparent, strategic academic budget proposals aligned with institutional priorities.",
    category: "service",
    attachments: ["Current budget.xlsx", "Strategic plan.pdf"],
    academicLevel: ["administrator"],
    discipline: "Financial Management",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["budget-planning", "resource-allocation", "financial-strategy", "stakeholder-engagement", "transparency"],
    prompt: `Act as an academic budget officer with resource allocation expertise.

Create budget planning framework:

1. Budget Analysis:
   - Current allocation review
   - Revenue stream analysis
   - Cost driver identification
   - Efficiency opportunities
   - Benchmark comparisons

2. Strategic Alignment:
   - Initiative prioritization
   - ROI calculations
   - Student impact metrics
   - Mission alignment scoring
   - Risk assessment

3. Proposal Development:
   - Base budget justification
   - New initiative requests
   - Reallocation recommendations
   - Revenue generation ideas
   - Contingency planning

4. Stakeholder Engagement:
   - Consultation process
   - Transparent communication
   - Trade-off discussions
   - Coalition building
   - Feedback integration

5. Implementation Planning:
   - Phasing strategy
   - Performance metrics
   - Monitoring systems
   - Adjustment protocols
   - Reporting schedule

Unit: [Department/College]
Budget context: [Growth, cuts, flat]
Timeline: [Budget cycle]
Constraints: [Known limitations]`
  },
  {
    title: "Lead Strategic Planning Initiative",
    desc: "Facilitate strategic planning processes that engage stakeholders and produce actionable plans.",
    category: "service",
    attachments: ["SWOT analysis.pdf", "Environmental scan.doc"],
    academicLevel: ["administrator"],
    discipline: "Strategic Planning",
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["strategic-planning", "facilitation", "stakeholder-engagement", "vision-development", "institutional-planning"],
    prompt: `Act as a strategic planning facilitator with higher education expertise.

Design strategic planning process:

1. Environmental Scan:
   - Internal strengths/weaknesses
   - External opportunities/threats
   - Competitor analysis
   - Trend identification
   - Stakeholder mapping

2. Visioning Process:
   - Vision statement development
   - Mission refinement
   - Values articulation
   - Success metrics definition
   - Aspiration setting

3. Strategic Priorities:
   - Goal identification (3-5)
   - Objective development
   - Strategy formulation
   - Initiative selection
   - Resource alignment

4. Implementation Framework:
   - Action plan template
   - Responsibility matrix
   - Timeline development
   - Resource allocation
   - Communication plan

5. Monitoring System:
   - KPI dashboard
   - Review schedule
   - Adjustment process
   - Annual reporting
   - Celebration planning

Unit level: [Department, college, institution]
Planning horizon: [3, 5, 10 years]
Stakeholders: [Groups to involve]
Current context: [Why planning now]`
  },
  {
    title: "Develop Partnership Agreement",
    desc: "Structure academic partnerships and collaborations with clear terms and mutual benefits.",
    category: "service",
    attachments: ["Partnership proposal.doc", "Due diligence.pdf"],
    academicLevel: ["administrator"],
    discipline: "Partnership Development",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["partnership-development", "collaboration", "agreements", "international-relations", "strategic-alliances"],
    prompt: `Act as a partnership development specialist in higher education.

Structure partnership agreement:

1. Partnership Framework:
   - Partnership type and scope
   - Mutual benefits articulation
   - Stakeholder identification
   - Governance structure
   - Communication protocols

2. Academic Components:
   - Program elements
   - Student exchange terms
   - Faculty collaboration
   - Research cooperation
   - Credential recognition

3. Operational Details:
   - Financial arrangements
   - Resource sharing
   - Intellectual property
   - Risk management
   - Quality assurance

4. Legal Considerations:
   - Liability provisions
   - Dispute resolution
   - Termination clauses
   - Compliance requirements
   - Renewal procedures

5. Implementation Plan:
   - Launch timeline
   - Marketing strategy
   - Success metrics
   - Review schedule
   - Relationship management

Partnership type: [Exchange, dual degree, etc.]
Partner institution: [Name and location]
Duration: [Length of agreement]
Primary goals: [Key objectives]`
  },
  {
    title: "Write Accreditation Self-Study",
    desc: "Prepare comprehensive self-study documents for accreditation reviews demonstrating compliance and excellence.",
    category: "service",
    attachments: ["Standards.pdf", "Evidence inventory.xlsx"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Accreditation",
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["accreditation", "self-study", "compliance", "quality-assurance", "documentation"],
    prompt: `Act as an accreditation specialist with successful review experience.

Develop accreditation self-study:

1. Standard Alignment:
   - Evidence mapping to standards
   - Gap analysis
   - Narrative structure
   - Cross-referencing system
   - Appendix organization

2. Institutional Overview:
   - Mission and history
   - Governance structure
   - Student profile
   - Faculty qualifications
   - Resource summary

3. Compliance Demonstration:
   - Policy documentation
   - Process descriptions
   - Outcome evidence
   - Continuous improvement
   - Stakeholder involvement

4. Quality Assurance:
   - Assessment systems
   - Data collection methods
   - Benchmark comparisons
   - Improvement actions
   - Effectiveness measures

5. Supporting Materials:
   - Evidence repository
   - Data displays
   - Survey results
   - Meeting minutes
   - Strategic documents

Accreditor: [Agency name]
Review type: [Initial, renewal]
Timeline: [Submission date]
Previous findings: [If reaffirmation]`
  },
  {
    title: "Facilitate Curriculum Revision",
    desc: "Lead curriculum reform initiatives balancing innovation with stakeholder needs and constraints.",
    category: "service",
    attachments: ["Current curriculum.doc", "Industry feedback.pdf"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Curriculum Development",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["curriculum-revision", "stakeholder-engagement", "educational-reform", "needs-assessment", "implementation"],
    prompt: `Act as a curriculum development specialist with reform experience.

Plan curriculum revision process:

1. Needs Assessment:
   - Stakeholder surveys
   - Industry advisory input
   - Student outcome analysis
   - Faculty perspectives
   - Benchmark studies

2. Design Framework:
   - Learning outcome revision
   - Competency mapping
   - Scaffolding strategy
   - Integration opportunities
   - Assessment alignment

3. Course Development:
   - New course proposals
   - Course modification plans
   - Prerequisite adjustments
   - Delivery mode options
   - Resource requirements

4. Implementation Planning:
   - Phasing strategy
   - Transition plans
   - Faculty development needs
   - Student communication
   - Catalog updates

5. Evaluation System:
   - Pilot testing approach
   - Feedback mechanisms
   - Success indicators
   - Adjustment protocols
   - Long-term assessment

Program: [Degree and field]
Drivers for change: [Why revise now]
Timeline: [Implementation target]
Constraints: [Resources, regulations]`
  },
  {
    title: "Coordinate Multi-Unit Initiative",
    desc: "Manage complex initiatives requiring coordination across multiple academic units.",
    category: "service",
    attachments: ["Initiative proposal.pdf", "Stakeholder map.doc"],
    academicLevel: ["administrator"],
    discipline: "Project Management",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["project-coordination", "multi-unit-collaboration", "initiative-management", "stakeholder-management", "implementation"],
    prompt: `Act as a project manager specializing in academic initiatives.

Coordinate multi-unit initiative:

1. Stakeholder Management:
   - Unit representation matrix
   - Communication plan
   - Meeting cadence
   - Decision rights
   - Conflict resolution

2. Project Structure:
   - Governance model
   - Working group formation
   - Charter development
   - Role definitions
   - Accountability systems

3. Implementation Planning:
   - Phase gate approach
   - Milestone scheduling
   - Resource allocation
   - Risk mitigation
   - Change management

4. Coordination Mechanisms:
   - Information sharing systems
   - Joint planning sessions
   - Progress tracking
   - Issue escalation
   - Celebration planning

5. Sustainability Planning:
   - Institutionalization strategy
   - Funding model
   - Succession planning
   - Knowledge transfer
   - Continuous improvement

Initiative: [Description and goals]
Units involved: [Departments/colleges]
Timeline: [Start to finish]
Resources: [Budget and support]`
  },
  {
    title: "Review Promotion and Tenure Files",
    desc: "Provide thorough, fair evaluations of faculty promotion and tenure dossiers.",
    category: "service",
    attachments: ["Evaluation criteria.pdf", "Candidate dossier.pdf"],
    academicLevel: ["faculty"],
    discipline: "Faculty Evaluation",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["promotion-tenure", "faculty-evaluation", "peer-review", "assessment", "academic-career"],
    prompt: `Act as a senior faculty member experienced in tenure review.

Structure P&T evaluation:

1. Teaching Evaluation:
   - Course portfolio review
   - Student evaluation analysis
   - Peer observation synthesis
   - Innovation and development
   - Mentoring contributions

2. Research Assessment:
   - Publication quality and quantity
   - Grant funding record
   - Citation impact
   - Research trajectory
   - Collaboration patterns

3. Service Contributions:
   - Internal service record
   - External service impact
   - Leadership roles
   - Committee effectiveness
   - Professional organizations

4. Holistic Evaluation:
   - Balanced contribution
   - Trajectory assessment
   - Peer comparisons
   - Future potential
   - Fit with unit needs

5. Letter Writing:
   - Strengths emphasis
   - Constructive concerns
   - Comparative context
   - Clear recommendation
   - Supporting evidence

Review level: [Department, college, external]
Candidate stage: [Assistant, Associate, Full]
Institutional type: [R1, Liberal arts, etc.]
Evaluation deadline: [Date due]`
  },
  {
    title: "Design Faculty Development Program",
    desc: "Create comprehensive professional development programs supporting faculty growth and success.",
    category: "service",
    attachments: ["Needs assessment.doc", "Budget allocation.xlsx"],
    academicLevel: ["administrator"],
    discipline: "Faculty Development",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["faculty-development", "program-design", "professional-growth", "needs-assessment", "capacity-building"],
    prompt: `Act as a faculty development director with program design expertise.

Design faculty development program:

1. Needs Assessment:
   - Survey design and analysis
   - Focus group findings
   - Performance gap identification
   - Career stage considerations
   - Disciplinary differences

2. Program Components:
   - Workshop series design
   - Learning community formation
   - Mentoring programs
   - Grant writing support
   - Teaching development

3. Delivery Methods:
   - In-person sessions
   - Online modules
   - Self-paced resources
   - Peer observation
   - External opportunities

4. Support Systems:
   - Individual consultations
   - Resource libraries
   - Funding opportunities
   - Recognition programs
   - Community building

5. Assessment Plan:
   - Participation tracking
   - Satisfaction measures
   - Skill development assessment
   - Impact on performance
   - ROI calculation

Target audience: [Faculty ranks/types]
Priority areas: [Top development needs]
Resources available: [Budget, staff]
Timeline: [Program launch and duration]`
  },
  {
    title: "Manage Crisis Communication",
    desc: "Develop clear, timely communication strategies for academic crises and challenging situations.",
    category: "service",
    attachments: ["Situation brief.doc", "Stakeholder list.xlsx"],
    academicLevel: ["administrator"],
    discipline: "Crisis Management",
    timeEstimate: "1-2 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["crisis-communication", "stakeholder-management", "message-development", "reputation-management", "response-planning"],
    prompt: `Act as a crisis communication specialist in higher education.

Develop crisis communication plan:

1. Situation Assessment:
   - Issue severity level
   - Stakeholder impact analysis
   - Timeline urgency
   - Legal considerations
   - Reputational risks

2. Message Development:
   - Key message points (3-5)
   - Audience-specific versions
   - Q&A preparation
   - Fact sheet creation
   - Correction protocols

3. Communication Channels:
   - Email announcements
   - Website updates
   - Social media strategy
   - Media relations
   - Internal communications

4. Stakeholder Management:
   - Communication sequence
   - Spokesperson designation
   - Feedback mechanisms
   - Update schedule
   - Rumor management

5. Recovery Planning:
   - Follow-up communications
   - Lessons learned process
   - Relationship rebuilding
   - Policy adjustments
   - Prevention strategies

Crisis type: [Academic, financial, safety]
Affected groups: [Students, faculty, public]
Timeline: [Immediate, developing]
Resources: [Communication team available]`
  },
  {
    title: "Evaluate Academic Support Services",
    desc: "Assess effectiveness of academic support services and recommend improvements.",
    category: "service",
    attachments: ["Service data.xlsx", "User feedback.doc"],
    academicLevel: ["administrator"],
    discipline: "Student Services",
    timeEstimate: "2-3 hours",
    complexity: "intermediate",
    collaborationType: "collaborative",
    tags: ["service-evaluation", "student-success", "program-assessment", "improvement-planning", "stakeholder-feedback"],
    prompt: `Act as a student success analyst with service evaluation expertise.

Evaluate support service effectiveness:

1. Service Assessment:
   - Usage statistics analysis
   - User satisfaction surveys
   - Outcome measurements
   - Cost-benefit analysis
   - Benchmark comparisons

2. Stakeholder Feedback:
   - Student focus groups
   - Faculty perspectives
   - Staff insights
   - Administrator priorities
   - External partner input

3. Gap Analysis:
   - Unmet needs identification
   - Service overlap assessment
   - Access barrier analysis
   - Equity considerations
   - Resource optimization

4. Improvement Recommendations:
   - Service enhancements
   - New program proposals
   - Staff development needs
   - Technology upgrades
   - Partnership opportunities

5. Implementation Planning:
   - Priority ranking
   - Phased approach
   - Resource requirements
   - Success metrics
   - Monitoring systems

Service type: [Tutoring, advising, etc.]
Student population: [Demographics served]
Current challenges: [Known issues]
Budget context: [Resources available]`
  },
  {
    title: "Create Diversity Action Plan",
    desc: "Develop comprehensive diversity, equity, and inclusion plans with measurable goals and accountability.",
    category: "service",
    attachments: ["DEI audit.pdf", "Climate survey.xlsx"],
    academicLevel: ["administrator"],
    discipline: "Diversity & Inclusion",
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["diversity-equity-inclusion", "strategic-planning", "climate-assessment", "accountability", "systemic-change"],
    prompt: `Act as a DEI strategic planning expert in higher education.

Develop diversity action plan:

1. Current State Assessment:
   - Demographic analysis
   - Climate survey results
   - Policy review
   - Practice audit
   - Benchmark comparisons

2. Goal Setting:
   - Specific targets (3-5 years)
   - Representation goals
   - Climate improvements
   - Success metrics
   - Accountability measures

3. Strategic Initiatives:
   - Recruitment strategies
   - Retention programs
   - Inclusive pedagogy
   - Bias interruption
   - Cultural competence

4. Implementation Structure:
   - Leadership roles
   - Committee formation
   - Resource allocation
   - Timeline development
   - Communication plan

5. Evaluation Framework:
   - Data collection plan
   - Progress monitoring
   - Annual reporting
   - Adjustment protocols
   - Celebration strategies

Unit level: [Department, college]
Current diversity: [Baseline data]
Institutional context: [Support level]
Timeline: [Implementation period]`
  },
  {
    title: "Lead Student Retention Initiative",
    desc: "Design interventions improving student persistence and graduation rates.",
    category: "service",
    attachments: ["Retention data.xlsx", "Risk factors.doc"],
    academicLevel: ["administrator"],
    discipline: "Student Success",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["student-retention", "intervention-design", "data-analysis", "student-success", "predictive-analytics"],
    prompt: `Act as a student retention specialist with intervention design expertise.

Create retention initiative plan:

1. Data Analysis:
   - Retention pattern identification
   - Risk factor analysis
   - Predictive modeling
   - Equity gap assessment
   - Intervention point mapping

2. Intervention Design:
   - Early alert systems
   - Mentoring programs
   - Academic support enhancement
   - Financial aid strategies
   - Belonging initiatives

3. Implementation Plan:
   - Pilot program design
   - Scaling strategy
   - Staff training needs
   - Technology requirements
   - Communication approach

4. Student Engagement:
   - Outreach strategies
   - Participation incentives
   - Peer support systems
   - Family involvement
   - Cultural responsiveness

5. Success Measurement:
   - KPI development
   - Tracking systems
   - Cohort comparisons
   - ROI calculation
   - Continuous improvement

Student population: [Demographics, size]
Current retention rate: [Baseline]
Target improvement: [Goals]
Resources available: [Budget, staff]`
  },
  {
    title: "Organize Academic Conference",
    desc: "Plan and execute successful academic conferences from proposal to post-event evaluation.",
    category: "service",
    attachments: ["Conference proposal.doc", "Budget estimate.xlsx"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Event Management",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["conference-planning", "event-management", "logistics", "program-development", "academic-community"],
    prompt: `Act as a conference organizing expert with academic event experience.

Plan academic conference:

1. Program Development:
   - Theme articulation
   - Keynote selection
   - Call for proposals
   - Review process
   - Session scheduling

2. Logistics Management:
   - Venue selection
   - Registration system
   - Accommodation arrangements
   - Catering planning
   - Technology setup

3. Marketing and Outreach:
   - Website development
   - Promotion strategy
   - Sponsor recruitment
   - Media relations
   - Social media plan

4. Budget Management:
   - Revenue projections
   - Expense categories
   - Sponsorship tiers
   - Registration pricing
   - Contingency planning

5. Execution and Follow-up:
   - Day-of coordination
   - Volunteer management
   - Problem solving protocols
   - Evaluation surveys
   - Thank you communications

Conference type: [Discipline, size]
Format: [In-person, virtual, hybrid]
Expected attendance: [Number]
Timeline: [Planning to event]`
  },
  {
    title: "Develop Online Program Proposal",
    desc: "Create comprehensive proposals for new online academic programs addressing market and quality needs.",
    category: "service",
    attachments: ["Market analysis.pdf", "Competitor scan.doc"],
    academicLevel: ["administrator"],
    discipline: "Program Development",
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["online-programs", "program-proposal", "market-analysis", "business-planning", "quality-assurance"],
    prompt: `Act as an online program development specialist.

Create online program proposal:

1. Market Analysis:
   - Demand assessment
   - Competitor analysis
   - Student profile
   - Employment outcomes
   - Growth projections

2. Program Design:
   - Learning outcomes
   - Curriculum structure
   - Delivery modalities
   - Technology requirements
   - Quality standards

3. Business Model:
   - Revenue projections
   - Cost structure
   - Pricing strategy
   - Partnership options
   - Break-even analysis

4. Implementation Plan:
   - Development timeline
   - Faculty preparation
   - Marketing strategy
   - Enrollment targets
   - Support services

5. Quality Assurance:
   - Accreditation alignment
   - Assessment plan
   - Student success metrics
   - Continuous improvement
   - Regular review schedule

Program: [Degree and field]
Target market: [Student demographics]
Competition: [Similar programs]
Resources: [Development budget]`
  },
  {
    title: "Facilitate Department Retreat",
    desc: "Plan and facilitate productive department retreats that build community and advance goals.",
    category: "service",
    attachments: ["Department goals.doc", "SWOT analysis.pdf"],
    academicLevel: ["faculty", "administrator"],
    discipline: "Team Development",
    timeEstimate: "1.5-2 hours",
    complexity: "intermediate",
    collaborationType: "collaborative",
    tags: ["retreat-facilitation", "team-building", "strategic-planning", "community-building", "goal-setting"],
    prompt: `Act as a retreat facilitator specializing in academic units.

Design department retreat:

1. Pre-Retreat Planning:
   - Goal setting with leadership
   - Agenda development
   - Pre-work assignments
   - Logistics coordination
   - Expectation setting

2. Retreat Activities:
   - Team building exercises
   - Visioning sessions
   - Problem-solving workshops
   - Strategic planning
   - Action planning

3. Facilitation Approach:
   - Engagement techniques
   - Conflict navigation
   - Consensus building
   - Energy management
   - Documentation methods

4. Outcomes Focus:
   - Concrete deliverables
   - Action item assignment
   - Timeline establishment
   - Accountability systems
   - Success metrics

5. Follow-up Strategy:
   - Summary document
   - Action plan distribution
   - Progress check-ins
   - Momentum maintenance
   - Next retreat planning

Department size: [Faculty and staff]
Retreat goals: [Primary objectives]
Duration: [Half-day, full-day, overnight]
Location: [On-campus, off-site]`
  },
  {
    title: "Write External Review Response",
    desc: "Craft thoughtful responses to external review recommendations demonstrating commitment to improvement.",
    category: "service",
    attachments: ["External review report.pdf", "Self-study.doc"],
    academicLevel: ["administrator"],
    discipline: "Quality Assurance",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["external-review", "response-writing", "improvement-planning", "stakeholder-engagement", "quality-improvement"],
    prompt: `Act as an administrator experienced in program review responses.

Draft external review response:

1. Opening Framework:
   - Appreciation for reviewers
   - Process summary
   - Overall reception
   - Commitment statement
   - Response organization

2. Recommendation Responses:
   - Accept/modify/decline stance
   - Rationale for position
   - Implementation plan
   - Resource requirements
   - Timeline commitment

3. Action Planning:
   - Priority ranking
   - Quick wins identification
   - Long-term initiatives
   - Resource allocation
   - Success indicators

4. Stakeholder Engagement:
   - Faculty involvement
   - Student input
   - Administrative support
   - External partner roles
   - Communication plan

5. Monitoring Framework:
   - Progress tracking
   - Annual updates
   - Mid-cycle review
   - Continuous improvement
   - Next review preparation

Review type: [Program, department]
Key recommendations: [Number and type]
Resources available: [Budget, support]
Timeline: [Response and implementation]`
  },
  {
    title: "Develop Alumni Engagement Strategy",
    desc: "Create comprehensive plans for building and maintaining strong alumni relationships.",
    category: "service",
    attachments: ["Alumni data.xlsx", "Past activities.doc"],
    prompt: `Act as an alumni relations specialist in higher education.

Create alumni engagement strategy:

1. Audience Segmentation:
   - Graduation year cohorts
   - Geographic clustering
   - Career field grouping
   - Engagement level tiers
   - Giving capacity levels

2. Engagement Programs:
   - Networking events
   - Mentoring programs
   - Guest speaking opportunities
   - Advisory board participation
   - Volunteer recruitment

3. Communication Plan:
   - Newsletter strategy
   - Social media engagement
   - Website updates
   - Event invitations
   - Personal outreach

4. Value Proposition:
   - Career services access
   - Continuing education
   - Library privileges
   - Campus facilities
   - Professional development

5. Metrics and Goals:
   - Engagement rates
   - Event attendance
   - Volunteer hours
   - Giving participation
   - Student interactions

Unit: [Department, college]
Alumni base: [Size and demographics]
Current engagement: [Baseline metrics]
Resources: [Staff and budget]`
  },
  {
    title: "Coordinate Institutional Research",
    desc: "Design and implement institutional research projects supporting data-informed decision making.",
    category: "service",
    attachments: ["Research questions.doc", "Data inventory.xlsx"],
    academicLevel: ["administrator"],
    discipline: "Institutional Research",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["institutional-research", "data-analysis", "survey-design", "decision-support", "assessment"],
    prompt: `Act as an institutional research analyst with survey and analysis expertise.

Design institutional research project:

1. Research Design:
   - Question formulation
   - Methodology selection
   - Sampling strategy
   - Timeline development
   - IRB considerations

2. Data Collection:
   - Survey instrument design
   - Administration plan
   - Response rate strategies
   - Data quality checks
   - Storage protocols

3. Analysis Plan:
   - Descriptive statistics
   - Inferential testing
   - Predictive modeling
   - Segmentation analysis
   - Trend identification

4. Reporting Strategy:
   - Audience-specific reports
   - Dashboard development
   - Infographic creation
   - Presentation planning
   - Distribution methods

5. Action Facilitation:
   - Stakeholder workshops
   - Recommendation development
   - Implementation support
   - Progress monitoring
   - Impact assessment

Research topic: [Area of inquiry]
Stakeholders: [Who needs results]
Timeline: [Project duration]
Resources: [Tools and support]`
  },
  {
    title: "Lead Space Planning Initiative",
    desc: "Optimize academic space utilization balancing pedagogical needs with resource constraints.",
    category: "service",
    attachments: ["Space inventory.xlsx", "Utilization data.pdf"],
    academicLevel: ["administrator"],
    discipline: "Facilities Management",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["space-planning", "resource-optimization", "facilities", "utilization-analysis", "change-management"],
    prompt: `Act as a space planning consultant for academic facilities.

Develop space optimization plan:

1. Current State Analysis:
   - Utilization assessment
   - Condition evaluation
   - Technology inventory
   - Accessibility audit
   - User satisfaction

2. Needs Assessment:
   - Enrollment projections
   - Pedagogical requirements
   - Research space needs
   - Student study spaces
   - Faculty offices

3. Optimization Strategies:
   - Scheduling efficiency
   - Flexible space design
   - Shared resource models
   - Technology integration
   - Sustainability measures

4. Implementation Planning:
   - Phasing strategy
   - Renovation priorities
   - Temporary relocations
   - Budget requirements
   - Communication plan

5. Change Management:
   - Stakeholder engagement
   - Pilot programs
   - Training needs
   - Policy updates
   - Feedback systems

Space type: [Classrooms, labs, offices]
Square footage: [Total area]
Budget constraints: [Available funding]
Timeline: [Implementation period]`
  },
  {
    title: "Develop Emergency Academic Continuity Plan",
    desc: "Create comprehensive plans ensuring academic continuity during emergencies and disruptions.",
    category: "service",
    attachments: ["Risk assessment.doc", "Current protocols.pdf"],
    academicLevel: ["administrator"],
    discipline: "Emergency Planning",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["emergency-planning", "academic-continuity", "risk-management", "crisis-response", "business-continuity"],
    prompt: `Act as an emergency planning specialist for academic operations.

Create academic continuity plan:

1. Risk Assessment:
   - Threat identification
   - Probability analysis
   - Impact evaluation
   - Vulnerability assessment
   - Mitigation priorities

2. Continuity Strategies:
   - Remote instruction protocols
   - Alternative delivery methods
   - Assessment modifications
   - Lab/clinical alternatives
   - Communication systems

3. Technology Infrastructure:
   - Platform requirements
   - Backup systems
   - Access provisions
   - Training needs
   - Support structures

4. Decision Framework:
   - Activation triggers
   - Decision authority
   - Communication cascade
   - Implementation timeline
   - Return protocols

5. Training and Testing:
   - Faculty preparation
   - Student orientation
   - Drill scheduling
   - Lessons learned process
   - Plan updates

Institution type: [Size and complexity]
Previous disruptions: [Experience]
Technology readiness: [Current state]
Timeline: [Development schedule]`
  },

  // --- Professional Development (25 prompts) ---
  {
    title: "Craft Compelling Grant Narrative",
    desc: "Write persuasive grant narratives that clearly articulate project significance and feasibility.",
    category: "development",
    attachments: ["Grant RFP.pdf", "Project outline.doc"],
    academicLevel: ["postdoc", "faculty"],
    discipline: "Grant Writing",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["grant-writing", "proposal-development", "narrative-crafting", "funding", "research-development"],
    prompt: `Act as a grant writing coach with extensive funding success.

Develop compelling grant narrative:

1. Project Summary:
   - Hook with compelling problem
   - Clear project description
   - Expected outcomes
   - Broader impacts
   - Innovation emphasis

2. Significance Section:
   - Literature synthesis
   - Gap identification
   - Theoretical contribution
   - Practical applications
   - Urgency argument

3. Approach Section:
   - Methodology justification
   - Timeline with milestones
   - Risk mitigation
   - Team qualifications
   - Preliminary data

4. Broader Impacts:
   - Educational integration
   - Diversity advancement
   - Community benefits
   - Knowledge dissemination
   - Sustainability plan

5. Writing Strategy:
   - Reviewer perspective
   - Clear structure
   - Visual elements
   - Jargon balance
   - Page limit optimization

Grant agency: [Funder name]
Program: [Specific opportunity]
Amount: [Request size]
Competition: [Success rate]
Review criteria: [Key factors]`
  },
  {
    title: "Prepare Job Market Materials",
    desc: "Develop comprehensive academic job application materials showcasing your qualifications effectively.",
    category: "development",
    attachments: ["CV.pdf", "Job posting.doc"],
    academicLevel: ["graduate", "postdoc"],
    discipline: "Career Development",
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["job-market", "application-materials", "cv-writing", "academic-career", "job-search"],
    prompt: `Act as an academic career coach with search committee experience.

Prepare job application materials:

1. Cover Letter:
   - Tailored opening paragraph
   - Research paragraph (past and future)
   - Teaching philosophy integration
   - Service/leadership experience
   - Fit with institution

2. CV Enhancement:
   - Strategic organization
   - Quantified achievements
   - Selective detail
   - Visual hierarchy
   - Keyword optimization

3. Teaching Statement:
   - Philosophy articulation
   - Evidence of effectiveness
   - Innovation examples
   - Inclusive practices
   - Assessment approach

4. Research Statement:
   - Past accomplishments
   - Current projects
   - Future trajectory
   - Funding potential
   - Collaboration opportunities

5. Diversity Statement:
   - Personal commitment
   - Past actions
   - Teaching integration
   - Research contributions
   - Future initiatives

Position type: [Rank and field]
Institution type: [R1, SLAC, etc.]
Materials required: [List]
Application deadline: [Date]`
  },
  {
    title: "Design Conference Workshop",
    desc: "Create engaging professional development workshops for academic conferences.",
    category: "development",
    attachments: ["Workshop proposal.doc", "Target audience.pdf"],
    academicLevel: ["faculty"],
    discipline: "Professional Development",
    timeEstimate: "2-3 hours",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["workshop-design", "conference-presentation", "professional-development", "facilitation", "adult-learning"],
    prompt: `Act as a workshop design expert for academic professional development.

Design conference workshop:

1. Learning Objectives:
   - Specific outcomes (3-5)
   - Skill development goals
   - Knowledge transfer aims
   - Application planning
   - Assessment methods

2. Workshop Structure:
   - Opening engagement (15 min)
   - Content delivery (30 min)
   - Interactive activities (45 min)
   - Application planning (20 min)
   - Wrap-up and resources (10 min)

3. Interactive Elements:
   - Small group exercises
   - Think-pair-share
   - Case study analysis
   - Role playing
   - Peer feedback

4. Materials Development:
   - Participant workbook
   - Slide design
   - Handout materials
   - Resource list
   - Follow-up tools

5. Facilitation Plan:
   - Room setup
   - Technology needs
   - Time management
   - Engagement strategies
   - Difficult participant handling

Workshop topic: [Subject]
Duration: [90 min, 3 hours, full day]
Audience size: [Expected number]
Experience level: [Beginner, advanced]`
  },
  {
    title: "Build Academic Network",
    desc: "Develop strategies for building professional networks that advance your academic career.",
    category: "development",
    attachments: ["Professional goals.doc", "Current contacts.xlsx"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: "Career Development",
    timeEstimate: "1.5-2 hours",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["networking", "career-advancement", "professional-relationships", "academic-community", "strategic-planning"],
    prompt: `Act as an academic networking strategist with career advancement expertise.

Build professional network strategy:

1. Network Mapping:
   - Current network audit
   - Gap identification
   - Target connections
   - Influence mapping
   - Relationship tiers

2. Conference Networking:
   - Pre-conference outreach
   - Session selection strategy
   - Introduction techniques
   - Follow-up protocols
   - Social event navigation

3. Digital Presence:
   - LinkedIn optimization
   - Twitter/X engagement
   - Research Gate profile
   - Personal website
   - Email signature

4. Relationship Cultivation:
   - Regular check-ins
   - Value offering
   - Collaboration proposals
   - Recommendation exchanges
   - Mentor engagement

5. Network Activation:
   - Request strategies
   - Reciprocity principles
   - Introduction facilitation
   - Group formation
   - Community building

Career stage: [Current position]
Goals: [Next 3-5 years]
Field: [Discipline]
Geographic scope: [Local, national, international]`
  },
  {
    title: "Develop Leadership Skills Plan",
    desc: "Create personalized leadership development plans for advancing into academic leadership roles.",
    category: "development",
    attachments: ["Leadership assessment.doc", "Career goals.pdf"],
    academicLevel: ["faculty"],
    discipline: "Leadership Development",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["leadership-development", "skill-building", "career-planning", "self-assessment", "academic-leadership"],
    prompt: `Act as a leadership development coach specializing in academia.

Create leadership development plan:

1. Self-Assessment:
   - Current strengths
   - Development areas
   - Leadership style
   - 360 feedback synthesis
   - Values clarification

2. Skill Development:
   - Priority competencies
   - Learning methods
   - Practice opportunities
   - Feedback mechanisms
   - Timeline goals

3. Experience Building:
   - Committee leadership
   - Project management
   - Initiative development
   - Crisis handling
   - Change leadership

4. Training Options:
   - Leadership programs
   - Executive coaching
   - Peer mentoring
   - Reading curriculum
   - Conference workshops

5. Career Progression:
   - Role targeting
   - Qualification building
   - Network development
   - Visibility strategies
   - Application preparation

Current role: [Position]
Aspired role: [Goal position]
Timeline: [Years to goal]
Resources: [Available support]`
  },
  {
    title: "Negotiate Academic Position",
    desc: "Prepare for successful negotiation of academic job offers and contract renewals.",
    category: "development",
    attachments: ["Offer letter.pdf", "Comparison data.xlsx"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["career development", "negotiation", "job search", "compensation", "startup packages"],
    prompt: `Act as an academic negotiation coach with administrative experience.

Prepare negotiation strategy:

1. Market Research:
   - Salary benchmarks
   - Standard packages
   - Peer comparisons
   - Regional variations
   - Discipline norms

2. Priority Setting:
   - Must-haves vs. nice-to-haves
   - Trade-off matrix
   - BATNA development
   - Walk-away points
   - Package valuation

3. Negotiation Points:
   - Salary and raises
   - Startup funds
   - Course releases
   - Summer support
   - Moving expenses
   - Equipment/space
   - Spousal hiring

4. Communication Strategy:
   - Initial response
   - Request framing
   - Justification preparation
   - Counter-offer handling
   - Written confirmation

5. Relationship Management:
   - Tone maintenance
   - Future colleague mindset
   - Enthusiasm expression
   - Gratitude practice
   - Bridge building

Position type: [Rank and field]
Institution type: [R1, SLAC, etc.]
Career stage: [Entry, mid, senior]
Market conditions: [Competitive landscape]`
  },
  {
    title: "Create Digital Teaching Portfolio",
    desc: "Build comprehensive online teaching portfolios demonstrating pedagogical excellence and innovation.",
    category: "development",
    attachments: ["Teaching materials.zip", "Student feedback.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: "Teaching Development",
    timeEstimate: "3-4 hours",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["teaching-portfolio", "digital-portfolio", "pedagogical-development", "documentation", "professional-showcase"],
    prompt: `Act as a teaching portfolio specialist with digital design expertise.

Design teaching portfolio:

1. Portfolio Structure:
   - Teaching philosophy
   - Course portfolio
   - Innovation showcase
   - Student testimonials
   - Professional development

2. Evidence Selection:
   - Syllabi samples
   - Assignment designs
   - Student work examples
   - Evaluation summaries
   - Peer observations

3. Narrative Development:
   - Reflective commentary
   - Growth demonstration
   - Challenge navigation
   - Success stories
   - Future directions

4. Digital Design:
   - Platform selection
   - Navigation structure
   - Visual consistency
   - Mobile optimization
   - Accessibility compliance

5. Impact Documentation:
   - Learning outcomes data
   - Student success stories
   - Innovation adoption
   - Recognition received
   - Scholarship of teaching

Purpose: [Job search, promotion, award]
Audience: [Search committees, reviewers]
Platform preference: [Website, PDF, system]
Timeline: [Completion needed by]`
  },
  {
    title: "Plan Sabbatical Proposal",
    desc: "Develop compelling sabbatical proposals aligned with institutional priorities and personal goals.",
    category: "development",
    attachments: ["Research plan.doc", "Sabbatical policy.pdf"],
    academicLevel: ["faculty"],
    discipline: "Career Development",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["sabbatical-planning", "proposal-writing", "research-planning", "professional-development", "career-strategy"],
    prompt: `Act as a sabbatical planning advisor with approval experience.

Create sabbatical proposal:

1. Project Description:
   - Clear objectives
   - Activities planned
   - Timeline details
   - Location justification
   - Expected outcomes

2. Institutional Benefits:
   - Curriculum enhancement
   - Research advancement
   - Partnership development
   - Reputation building
   - Student opportunities

3. Preparation Evidence:
   - Preliminary work
   - Partnerships established
   - Funding secured
   - Invitations received
   - Resources confirmed

4. Coverage Planning:
   - Course coverage
   - Committee responsibilities
   - Advisee arrangements
   - Research continuity
   - Return transition

5. Deliverables:
   - Publications expected
   - Courses developed
   - Partnerships formed
   - Grants submitted
   - Reports promised

Sabbatical type: [Research, teaching, service]
Duration: [Semester, year]
Location: [Home, away, combination]
Career timing: [Years to tenure/promotion]`
  },
  {
    title: "Develop Consulting Practice",
    desc: "Build academic consulting practices that complement your faculty role and expand impact.",
    category: "development",
    attachments: ["Expertise areas.doc", "Institutional policy.pdf"],
    academicLevel: ["faculty"],
    discipline: "Entrepreneurship",
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["consulting", "entrepreneurship", "expertise-monetization", "business-development", "professional-growth"],
    prompt: `Act as an academic consulting advisor with business development experience.

Develop consulting practice:

1. Service Definition:
   - Expertise positioning
   - Service offerings
   - Client identification
   - Value proposition
   - Differentiation strategy

2. Business Structure:
   - Entity formation
   - Conflict policies
   - Time allocation
   - Pricing strategy
   - Contract templates

3. Marketing Approach:
   - Website development
   - LinkedIn presence
   - Speaking opportunities
   - Publication strategy
   - Referral network

4. Client Management:
   - Proposal writing
   - Project scoping
   - Delivery methods
   - Quality assurance
   - Relationship maintenance

5. Balance Management:
   - Academic priorities
   - Time boundaries
   - Conflict avoidance
   - Synergy creation
   - Disclosure requirements

Expertise area: [Your specialty]
Target clients: [Industry, government, nonprofits]
Time available: [Hours per month]
Institution stance: [Supportive, restrictive]`
  },
  {
    title: "Write Book Proposal",
    desc: "Craft compelling academic book proposals for university presses and commercial publishers.",
    category: "development",
    attachments: ["Chapter outline.doc", "Sample chapters.pdf"],
    academicLevel: ["faculty"],
    discipline: "Academic Publishing",
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["book-proposal", "academic-publishing", "writing", "scholarly-communication", "publishing-strategy"],
    prompt: `Act as an academic publishing consultant with acquisitions experience.

Develop book proposal:

1. Project Overview:
   - Book thesis
   - Unique contribution
   - Target audience
   - Market competition
   - Length and timeline

2. Chapter Outline:
   - Chapter summaries (200 words each)
   - Argument progression
   - Evidence highlights
   - Key examples
   - Internal coherence

3. Market Analysis:
   - Competing titles
   - Differentiation points
   - Course adoption potential
   - Trade crossover
   - International appeal

4. Author Platform:
   - Qualifications
   - Previous publications
   - Speaking engagements
   - Media experience
   - Network reach

5. Sample Materials:
   - Introduction chapter
   - Additional chapter
   - Writing style demonstration
   - Research depth
   - Accessibility balance

Book type: [Monograph, textbook, trade]
Publisher targets: [University press, commercial]
Stage: [Concept, partial, complete]
Timeline: [Submission to publication]`
  },
  {
    title: "Pursue Academic Awards",
    desc: "Strategically pursue academic awards and honors that advance your career.",
    category: "development",
    attachments: ["Award criteria.pdf", "CV.doc"],
    prompt: `Act as an awards strategist with nomination committee experience.

Develop awards pursuit strategy:

1. Award Identification:
   - Eligibility assessment
   - Competitiveness evaluation
   - Strategic value
   - Timeline mapping
   - Application requirements

2. Application Development:
   - Narrative crafting
   - Evidence compilation
   - Letter solicitation
   - Package organization
   - Submission optimization

3. Nomination Letters:
   - Recommender selection
   - Information packets
   - Key points emphasis
   - Timeline management
   - Thank you protocols

4. Portfolio Building:
   - Achievement documentation
   - Impact quantification
   - Media coverage
   - Testimonial collection
   - Visual materials

5. Interview Preparation:
   - Common questions
   - Presentation development
   - Achievement stories
   - Vision articulation
   - Q&A practice

Award type: [Teaching, research, service]
Level: [Institutional, national, international]
Career stage: [Current position]
Previous awards: [Recognition received]`
  },
  {
    title: "Create Media Engagement Strategy",
    desc: "Develop strategies for engaging with media to share expertise and build public profile.",
    category: "development",
    attachments: ["Research summary.doc", "Bio.pdf"],
    prompt: `Act as a media relations coach for academic experts.

Build media engagement strategy:

1. Expert Positioning:
   - Key message development
   - Expertise framing
   - Bio optimization
   - Headshot selection
   - Contact accessibility

2. Media Preparation:
   - Sound bite development
   - Bridging techniques
   - Difficult questions
   - Interview formats
   - Appearance preparation

3. Outreach Strategy:
   - Press release writing
   - Journalist relationships
   - Op-ed pitching
   - HARO participation
   - University PR coordination

4. Content Creation:
   - Blog post topics
   - Podcast pitching
   - Video content
   - Social media presence
   - Public scholarship

5. Crisis Preparedness:
   - Controversial topics
   - Misrepresentation handling
   - Correction requests
   - Boundary setting
   - Institutional alignment

Expertise area: [Your specialty]
Media goals: [Reach, impact]
Experience level: [Media newcomer, experienced]
Time commitment: [Hours per month]`
  },
  {
    title: "Navigate Career Transition",
    desc: "Plan strategic transitions between academic positions or into alternative careers.",
    category: "development",
    attachments: ["Current CV.pdf", "Target positions.doc"],
    prompt: `Act as a career transition strategist with academic mobility expertise.

Plan career transition:

1. Self-Assessment:
   - Motivation clarification
   - Skills inventory
   - Values alignment
   - Gap analysis
   - Timeline setting

2. Market Research:
   - Opportunity scanning
   - Requirement analysis
   - Network mapping
   - Compensation research
   - Geographic considerations

3. Material Preparation:
   - CV transformation
   - Portfolio development
   - Narrative crafting
   - Reference cultivation
   - Online presence

4. Skill Development:
   - Gap filling priorities
   - Training options
   - Certification needs
   - Experience building
   - Credibility establishment

5. Transition Management:
   - Financial planning
   - Relationship maintenance
   - Reputation protection
   - Opportunity creation
   - Risk mitigation

Current position: [Role and institution]
Target transition: [Goal position/field]
Timeline: [Urgency level]
Constraints: [Geographic, financial]`
  },
  {
    title: "Build Grant Team",
    desc: "Assemble and manage effective grant teams for large collaborative proposals.",
    category: "development",
    attachments: ["Grant opportunity.pdf", "Potential collaborators.xlsx"],
    prompt: `Act as a collaborative grant strategist with team leadership experience.

Build grant team strategy:

1. Team Composition:
   - Expertise mapping
   - Role definition
   - Capacity assessment
   - Diversity considerations
   - Institutional balance

2. Collaboration Structure:
   - Leadership model
   - Decision processes
   - Communication protocols
   - Meeting schedules
   - Document management

3. Proposal Development:
   - Writing assignments
   - Integration strategy
   - Review cycles
   - Version control
   - Deadline management

4. Budget Negotiation:
   - Resource distribution
   - Indirect cost handling
   - Subaward structuring
   - Cost sharing
   - Equipment sharing

5. Partnership Agreements:
   - IP arrangements
   - Publication plans
   - Data sharing
   - Conflict resolution
   - Success metrics

Grant size: [Budget total]
Team size: [Number of investigators]
Institutions: [Single, multiple]
Deadline: [Submission date]`
  },
  {
    title: "Develop Executive Education",
    desc: "Create executive education programs leveraging academic expertise for professional audiences.",
    category: "development",
    attachments: ["Subject expertise.doc", "Market analysis.pdf"],
    prompt: `Act as an executive education designer with program development experience.

Design executive program:

1. Program Concept:
   - Learning objectives
   - Target audience
   - Unique value proposition
   - Competitive positioning
   - Credential offering

2. Curriculum Design:
   - Module structure
   - Content progression
   - Case selection
   - Guest speakers
   - Experiential components

3. Delivery Format:
   - Duration and schedule
   - Online/in-person mix
   - Cohort structure
   - International components
   - Networking elements

4. Business Model:
   - Pricing strategy
   - Revenue projections
   - Cost structure
   - Marketing plan
   - Partnership opportunities

5. Quality Assurance:
   - Faculty selection
   - Material development
   - Participant feedback
   - Continuous improvement
   - Alumni engagement

Topic area: [Subject expertise]
Target market: [Industry, level]
Format preference: [Intensive, distributed]
Institutional support: [Resources available]`
  },
  {
    title: "Create Research Blog",
    desc: "Develop engaging research blogs that communicate scholarship to broader audiences.",
    category: "development",
    attachments: ["Recent publications.pdf", "Research topics.doc"],
    prompt: `Act as a science communication expert specializing in research blogging.

Develop research blog strategy:

1. Blog Setup:
   - Platform selection
   - Design choices
   - Domain decisions
   - SEO optimization
   - Analytics setup

2. Content Strategy:
   - Post frequency
   - Topic calendar
   - Series development
   - Guest contributions
   - Multimedia integration

3. Writing Approach:
   - Audience identification
   - Jargon translation
   - Story structure
   - Visual elements
   - Citation balance

4. Promotion Strategy:
   - Social media integration
   - Email newsletter
   - Cross-posting
   - Community engagement
   - Media pitching

5. Impact Measurement:
   - Traffic analytics
   - Engagement metrics
   - Citation tracking
   - Media pickup
   - Career benefits

Research area: [Your field]
Target audience: [Public, peers, students]
Time available: [Hours per month]
Writing experience: [Comfort level]`
  },
  {
    title: "Pursue International Collaboration",
    desc: "Develop strategies for establishing productive international research and teaching partnerships.",
    category: "development",
    attachments: ["Research interests.doc", "Target countries.pdf"],
    prompt: `Act as an international collaboration facilitator with global partnership experience.

Build international collaboration:

1. Partner Identification:
   - Institution research
   - Researcher matching
   - Network activation
   - Conference connections
   - Introduction strategies

2. Collaboration Development:
   - Initial contact
   - Mutual benefit articulation
   - Project scoping
   - Resource planning
   - Timeline agreement

3. Funding Strategy:
   - International grants
   - Bilateral programs
   - Travel funding
   - Exchange programs
   - Joint appointments

4. Logistics Management:
   - Communication tools
   - Time zone coordination
   - Document sharing
   - Language considerations
   - Cultural navigation

5. Sustainability Planning:
   - MOU development
   - Student exchange
   - Joint programs
   - Regular renewal
   - Impact documentation

Research area: [Field of collaboration]
Target regions: [Countries/institutions]
Collaboration type: [Research, teaching, both]
Resources: [Funding available]`
  },
  {
    title: "Design Innovation Workshop",
    desc: "Create workshops that foster innovation and creative problem-solving in academic settings.",
    category: "development",
    attachments: ["Workshop goals.doc", "Participant list.xlsx"],
    prompt: `Act as an innovation facilitator specializing in design thinking for academia.

Design innovation workshop:

1. Workshop Framework:
   - Innovation objectives
   - Design thinking process
   - Time allocation
   - Space requirements
   - Material needs

2. Activities Sequence:
   - Empathy exercises
   - Problem definition
   - Ideation techniques
   - Prototype development
   - Testing strategies

3. Facilitation Techniques:
   - Energy management
   - Creativity prompts
   - Constraint introduction
   - Team dynamics
   - Breakthrough moments

4. Output Capture:
   - Idea documentation
   - Priority matrices
   - Action planning
   - Team formation
   - Follow-up structure

5. Implementation Support:
   - Resource identification
   - Pilot planning
   - Success metrics
   - Iteration process
   - Scaling strategies

Challenge focus: [Problem to solve]
Participants: [Number and roles]
Duration: [Half-day, full day]
Desired outcomes: [Specific goals]`
  },
  {
    title: "Build Patent Portfolio",
    desc: "Develop strategies for identifying, protecting, and commercializing academic innovations.",
    category: "development",
    attachments: ["Invention disclosure.doc", "Prior art search.pdf"],
    prompt: `Act as a technology transfer advisor with patent expertise.

Develop patent strategy:

1. Invention Assessment:
   - Novelty evaluation
   - Commercial potential
   - Patent landscape
   - Protection strategy
   - Timing decisions

2. Disclosure Process:
   - Documentation requirements
   - Inventorship determination
   - University policies
   - Conflict management
   - Timeline planning

3. Patent Application:
   - Provisional vs. utility
   - Claims strategy
   - International filing
   - Cost management
   - Attorney collaboration

4. Commercialization Path:
   - Licensing options
   - Startup formation
   - Industry partnerships
   - Marketing strategies
   - Revenue models

5. Academic Integration:
   - Publication timing
   - Student involvement
   - Presentation strategies
   - Grant implications
   - Promotion considerations

Technology area: [Field of invention]
Development stage: [Concept, prototype, tested]
Commercial interest: [Expressed interest level]
Resources: [Funding for patents]`
  },
  {
    title: "Develop MOOC Course",
    desc: "Design and launch massive open online courses that extend your teaching impact globally.",
    category: "development",
    attachments: ["Course concept.doc", "Learning objectives.pdf"],
    prompt: `Act as a MOOC design specialist with platform experience.

Create MOOC development plan:

1. Course Design:
   - Learning objectives
   - Module structure
   - Content outline
   - Assessment strategy
   - Certification options

2. Content Production:
   - Video planning
   - Script development
   - Visual design
   - Interactive elements
   - Supplementary materials

3. Platform Strategy:
   - Platform selection
   - Technical requirements
   - Enrollment projections
   - Pricing decisions
   - Marketing approach

4. Engagement Design:
   - Discussion forums
   - Peer assessment
   - Live sessions
   - Community building
   - Completion incentives

5. Sustainability Plan:
   - Update schedule
   - TA/facilitation model
   - Revenue sharing
   - Research opportunities
   - Career benefits

Course topic: [Subject area]
Target audience: [Learner profile]
Platform preference: [Coursera, edX, etc.]
Timeline: [Launch date]`
  },
  {
    title: "Join Editorial Board",
    desc: "Position yourself for editorial board appointments and excel in editorial service.",
    category: "development",
    attachments: ["Publication record.pdf", "Review experience.doc"],
    prompt: `Act as an editorial board advisor with journal leadership experience.

Pursue editorial position:

1. Positioning Strategy:
   - Journal targeting
   - Qualification building
   - Network cultivation
   - Visibility raising
   - Application timing

2. Application Materials:
   - CV tailoring
   - Editorial vision
   - Review philosophy
   - Special issue ideas
   - Innovation proposals

3. Board Responsibilities:
   - Manuscript handling
   - Reviewer recruitment
   - Quality standards
   - Special issues
   - Strategic planning

4. Excellence Practices:
   - Timely responses
   - Constructive feedback
   - Conflict management
   - Diversity promotion
   - Innovation support

5. Career Advancement:
   - Leadership progression
   - Journal development
   - Field influence
   - Network expansion
   - Recognition building

Target journals: [List of journals]
Current experience: [Reviews, guest editing]
Time available: [Hours per month]
Career goals: [Editor aspirations]`
  },
  {
    title: "Develop Policy Influence",
    desc: "Build capacity to influence policy through research translation and stakeholder engagement.",
    category: "development",
    attachments: ["Research findings.pdf", "Policy relevance.doc"],
    prompt: `Act as a policy engagement specialist with research translation experience.

Build policy influence strategy:

1. Research Translation:
   - Policy brief writing
   - Key message distillation
   - Evidence packaging
   - Visual communication
   - Plain language use

2. Stakeholder Mapping:
   - Decision maker identification
   - Influencer networks
   - Coalition opportunities
   - Opposition analysis
   - Timing considerations

3. Engagement Tactics:
   - Legislative testimony
   - Advisory positions
   - Media commentary
   - Public presentations
   - Relationship building

4. Impact Documentation:
   - Policy citations
   - Legislative influence
   - Media coverage
   - Advisory appointments
   - Change attribution

5. Sustainability:
   - Funding sources
   - Institutional support
   - Team building
   - Succession planning
   - Legacy creation

Policy area: [Domain of influence]
Level: [Local, state, national, international]
Current engagement: [Existing connections]
Time horizon: [Short-term, long-term]`
  },
  {
    title: "Create Mentoring Program",
    desc: "Design structured mentoring programs that support the next generation of academics.",
    category: "development",
    attachments: ["Program goals.doc", "Resources available.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "90-120 minutes",
    complexity: "advanced",
    collaborationType: "collaborative",
    tags: ["mentorship", "professional development", "career guidance", "relationship building", "program design"],
    prompt: `Act as a mentoring program designer with diversity and inclusion expertise.

Develop mentoring program:

1. Program Structure:
   - Mentoring model (one-on-one, group, peer)
   - Duration and commitment
   - Meeting frequency
   - Goal setting framework
   - Success metrics

2. Matching Process:
   - Application design
   - Selection criteria
   - Matching algorithm
   - Diversity considerations
   - Backup plans

3. Training Components:
   - Mentor preparation
   - Mentee orientation
   - Skill workshops
   - Resource provision
   - Ongoing support

4. Program Activities:
   - Structured conversations
   - Professional development
   - Networking events
   - Career planning
   - Celebration events

5. Evaluation System:
   - Progress tracking
   - Satisfaction surveys
   - Outcome measurement
   - Program improvement
   - Alumni engagement

Target audience: [Who to mentor]
Program scale: [Number of pairs]
Resources: [Budget and support]
Timeline: [Program duration]`
  },
  {
    title: "Pursue Fulbright Opportunity",
    desc: "Develop competitive Fulbright applications for teaching and research abroad.",
    category: "development",
    attachments: ["Project concept.doc", "Host letter.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "3-4 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["international opportunities", "fellowships", "grants", "professional development", "global engagement"],
    prompt: `Act as a Fulbright advisor with successful application experience.

Prepare Fulbright application:

1. Project Development:
   - Country selection rationale
   - Project significance
   - Feasibility demonstration
   - Host collaboration
   - Mutual benefit

2. Statement Writing:
   - Project statement craft
   - Personal statement development
   - Cultural engagement
   - Language preparation
   - Impact articulation

3. Host Affiliation:
   - Institution selection
   - Contact strategies
   - Letter solicitation
   - Resource confirmation
   - Integration planning

4. Application Strength:
   - Review criteria alignment
   - Competitive differentiation
   - Weakness mitigation
   - Reference selection
   - Timeline optimization

5. Interview Preparation:
   - Common questions
   - Project pitch
   - Cultural knowledge
   - Flexibility demonstration
   - Enthusiasm expression

Program type: [Scholar, specialist]
Country choice: [Target destination]
Project focus: [Teaching, research, both]
Timeline: [Application deadline]`
  },
  {
    title: "Build Entrepreneurial Skills",
    desc: "Develop entrepreneurial capabilities for academic innovation and venture creation.",
    category: "development",
    attachments: ["Innovation concept.doc", "Market research.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "2-3 hours",
    complexity: "advanced",
    collaborationType: "individual",
    tags: ["entrepreneurship", "innovation", "startup", "commercialization", "business development"],
    prompt: `Act as an academic entrepreneurship coach with startup experience.

Develop entrepreneurial skills:

1. Opportunity Recognition:
   - Problem identification
   - Market validation
   - Customer discovery
   - Competition analysis
   - Value proposition

2. Business Model:
   - Revenue streams
   - Cost structure
   - Key partnerships
   - Resource requirements
   - Scaling strategy

3. Funding Strategy:
   - SBIR/STTR grants
   - Angel investors
   - Venture capital
   - Crowdfunding
   - University resources

4. Team Building:
   - Co-founder selection
   - Advisory board
   - Student involvement
   - Contractor management
   - Equity structure

5. Academic Balance:
   - Conflict management
   - Time allocation
   - IP navigation
   - Tenure considerations
   - Exit strategies

Innovation area: [Technology/service]
Development stage: [Idea, prototype, revenue]
University support: [Incubator, policies]
Goals: [Lifestyle, growth, exit]`
  },
  {
    title: "Enhance Public Speaking",
    desc: "Develop advanced public speaking skills for academic presentations and keynote addresses.",
    category: "development",
    attachments: ["Upcoming talks.doc", "Speaking goals.pdf"],
    academicLevel: ["graduate", "postdoc", "faculty"],
    discipline: ["general"],
    timeEstimate: "60-90 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["public speaking", "presentation skills", "communication", "professional development", "keynotes"],
    prompt: `Act as a public speaking coach specializing in academic presentations.

Enhance speaking skills:

1. Presentation Design:
   - Story arc development
   - Visual design principles
   - Slide optimization
   - Handout creation
   - Technology integration

2. Delivery Techniques:
   - Voice modulation
   - Body language
   - Eye contact strategies
   - Stage presence
   - Energy management

3. Audience Engagement:
   - Opening hooks
   - Interactive elements
   - Question handling
   - Difficult audiences
   - Cultural sensitivity

4. Content Mastery:
   - Memory techniques
   - Improvisation skills
   - Time management
   - Technical explanations
   - Complexity balance

5. Professional Growth:
   - Speaker bio development
   - Fee negotiation
   - Speaking portfolio
   - Video recording
   - Feedback integration

Speaking goals: [Keynotes, TED talks, etc.]
Current level: [Experience and comfort]
Upcoming opportunities: [Scheduled talks]
Development timeline: [Improvement goals]`
  },
  {
    title: "Build Presentation & Slide Outline",
    desc: "Create a complete teaching presentation plan with detailed slide-by-slide structure.",
    category: "teaching",
    attachments: ["Slide outline template.docx"],
    academicLevel: ["undergraduate", "graduate", "faculty"],
    discipline: ["general"],
    timeEstimate: "45-60 minutes",
    complexity: "intermediate",
    collaborationType: "individual",
    tags: ["presentation", "slides", "lesson planning", "instructional design", "teaching"],
    prompt: `Act as an instructional design coach who specializes in creating compelling academic presentations.

Help me build a full presentation plan and slide outline for:
- Topic focus: [Presentation topic]
- Course & level: [Course name + level]
- Audience profile: [Student background, size, needs]
- Session length: [Minutes]
- Instructional mode: [In-person, hybrid, online]
- Preferred tools: [PowerPoint, Google Slides, etc.]

Deliverables:
1. Learning outcomes (3-4 measurable statements).
2. Session flow (hook, core segments, transitions, closing).
3. Slide-by-slide outline including:
   - Slide number & title
   - Purpose of the slide
   - Key talking points (bullet-ready text)
   - Suggested visuals/media or interactive elements
4. Engagement strategy (questions, activities, checks for understanding).
5. Accessibility & inclusivity considerations (captioning, alt-text cues, culturally responsive notes).
6. Speaker notes for the opening and closing remarks.

Adapt tone for higher education teaching and keep suggestions concise but classroom-ready.`
  }
];

// Make the data available globally for scripts.js
window.PROMPTS = PROMPTS;
