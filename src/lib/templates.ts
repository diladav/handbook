import { HandbookConfig, GeneratedHandbook, GeneratedSection } from "@/types";

/**
 * Professional handbook section templates with placeholders
 * Each template is designed to be customizable and production-ready
 */
const HANDBOOK_TEMPLATES: Record<string, string> = {
  "welcome-message": `# Welcome to {{COMPANY_NAME}}

Dear New Team Member,

We are delighted to welcome you to the {{COMPANY_NAME}} family! Whether you are joining us as a full-time employee, part-time team member, or contractor, we are excited to have you on board. This handbook is designed to help you understand our company culture, values, and policies so that you can hit the ground running and make meaningful contributions from day one.

## About {{COMPANY_NAME}}

{{COMPANY_NAME}} was founded in {{FOUNDED_YEAR}} with a mission to {{MISSION}}. Today, we operate as a {{COMPANY_SIZE}} {{INDUSTRY}} company headquartered in {{LOCATION}}. Our vision is {{VISION}}, and we are committed to these core values: {{VALUES}}.

Our CEO and founder, {{CEO_NAME}}, set the tone for everything we do here. We operate with integrity, collaboration, and a relentless commitment to excellence. Every team member plays a vital role in bringing these values to life every single day.

## Your Role in Our Culture

This handbook reflects our commitment to creating a workplace where talent thrives, innovation flourishes, and people genuinely enjoy coming to work. As a new member of our team, you have the opportunity to help shape our future. We believe in open communication, continuous learning, and supporting one another through challenges and celebrations alike.

We encourage you to read through this handbook thoroughly, ask questions, and reach out to Human Resources or your direct manager if you need clarification on any policies. Your success is our success, and we are here to support you every step of the way.

Welcome aboard!

Warm regards,
{{CEO_NAME}}
Founder & CEO, {{COMPANY_NAME}}`,

  "company-culture": `# Company Culture & Values

## Our Mission

{{MISSION}}

## Our Vision

{{VISION}}

## Our Core Values

At {{COMPANY_NAME}}, everything we do is guided by our five core values:

### {{VALUE_1}}
{{VALUE_1_DESCRIPTION}}

### {{VALUE_2}}
{{VALUE_2_DESCRIPTION}}

### {{VALUE_3}}
{{VALUE_3_DESCRIPTION}}

### {{VALUE_4}}
{{VALUE_4_DESCRIPTION}}

### {{VALUE_5}}
{{VALUE_5_DESCRIPTION}}

## Living Our Values

Our values are not just words on a wall—they are the foundation of how we make decisions, treat each other, and serve our customers and community. Every day, you have the opportunity to embody these values in your work and interactions with colleagues. We celebrate team members who demonstrate these values and hold ourselves accountable to the highest standards of integrity and excellence.

## Workplace Environment

We foster a collaborative, inclusive workplace where diverse perspectives are valued and respected. We believe that our differences make us stronger, and we are committed to creating an environment where everyone can do their best work, regardless of background, identity, or role.`,

  "employment-policies": `# Employment Policies

## Equal Opportunity Employment

{{COMPANY_NAME}} is an Equal Opportunity Employer. We are committed to building and maintaining a workplace free from discrimination. We do not discriminate on the basis of race, color, religion, sex, national origin, age, disability, sexual orientation, gender identity, military status, or any other protected characteristic. This commitment applies to all aspects of employment, including recruitment, hiring, compensation, benefits, promotions, training, and termination.

Any employee who believes they have been subjected to discrimination should immediately report the incident to the Human Resources Department.

## Work Model & Expectations

### Work Arrangement
{{WORK_MODEL}} work is our standard arrangement. Team members are expected to be available during core hours to collaborate with colleagues and customers.

### Work Schedule
Our standard work week is {{WORK_SCHEDULE}}. Flexible schedules may be available with manager approval, subject to business needs.

### Dress Code
{{DRESS_CODE}}

### Probation Period
All new employees are subject to a {{PROBATION_PERIOD}} probation period. During this time, either party may terminate the employment relationship with one week's notice (or no notice at the company's discretion). After successful completion of the probation period, employment becomes subject to the notice period outlined below.

### Notice Period
Employees who wish to resign should provide at least {{NOTICE_PERIOD}} notice in writing to their manager and the Human Resources Department. We also provide {{NOTICE_PERIOD}} notice in the event of termination without cause.

## Performance Expectations

All employees are expected to:
- Perform their job duties with professionalism and excellence
- Maintain a safe and respectful workplace
- Communicate openly and honestly with colleagues and management
- Comply with all company policies and procedures
- Treat customers, vendors, and colleagues with respect
- Continuously develop their skills and knowledge

Performance is evaluated on an annual basis through formal performance reviews conducted by your direct manager.

## Overtime Policy

{{OVERTIME_POLICY}} Eligible employees will be compensated for overtime work in accordance with applicable federal and state labor laws.`,

  "code-of-conduct": `# Code of Conduct

## Our Standards of Conduct

At {{COMPANY_NAME}}, we are committed to the highest standards of professional conduct and ethical behavior. This Code of Conduct applies to all employees, contractors, consultants, and representatives. By joining our team, you agree to uphold these standards and support our commitment to a respectful, inclusive, and professional workplace.

## Respectful Workplace

We are committed to maintaining a workplace free from discrimination, harassment, and intimidation. All employees must:
- Treat colleagues with respect and dignity
- Refrain from any form of verbal, physical, or sexual harassment
- Respect the personal boundaries and privacy of others
- Avoid using offensive language or behavior
- Support colleagues who report inappropriate behavior

Any form of harassment, bullying, or disrespectful conduct will not be tolerated and may result in disciplinary action, up to and including termination.

## Confidentiality & Intellectual Property

Employees may have access to confidential company information, trade secrets, client data, and proprietary business methods. All employees agree to:
- Keep all confidential information strictly confidential
- Not disclose confidential information to unauthorized parties
- Protect company data and systems from unauthorized access
- Return all company property upon separation
- Not misappropriate company intellectual property

Violation of confidentiality obligations may result in immediate termination and legal action.

## Conflicts of Interest

Employees must disclose any potential conflicts of interest to Human Resources. A conflict of interest occurs when your personal interests might interfere with your duties to {{COMPANY_NAME}}. Examples include:
- Financial interests in suppliers or competitors
- Outside employment that conflicts with your role
- Accepting gifts or favors from customers or vendors
- Hiring or supervising close family members

## Compliance with Laws

All employees must comply with applicable federal, state, and local laws and regulations. This includes laws related to employment, health and safety, environmental protection, and anti-corruption. Any employee who becomes aware of illegal conduct should report it immediately to management or Human Resources.

## Use of Company Property & Resources

Company property, equipment, and resources are provided for business purposes. Employees must:
- Use company property responsibly and return it in good condition
- Not use company equipment for personal business without authorization
- Maintain appropriate security and password protocols
- Not access or use systems for which they lack authorization
- Follow the Acceptable Use Policy for technology resources`,

  "anti-harassment-policy": `# Anti-Harassment & Anti-Discrimination Policy

## Commitment to a Safe Workplace

{{COMPANY_NAME}} is committed to providing a workplace free from harassment, discrimination, and retaliation. We believe that every employee deserves to work in an environment characterized by respect, dignity, and professional conduct. This policy applies to all employees, contractors, consultants, vendors, and other representatives of the company.

## Definition of Harassment

Harassment is any unwelcome conduct, communication, or physical action based on protected characteristics or personal attributes that creates an intimidating, hostile, or offensive work environment. Harassment can be verbal, written, visual, or physical and includes but is not limited to:

- Slurs, stereotyping, or negative comments about protected characteristics
- Unwelcome jokes or comments of a sexual, racial, religious, or otherwise offensive nature
- Intimidating, threatening, or hostile behavior
- Unwelcome physical contact or touching
- Offensive imagery, graffiti, or written materials
- Persistent exclusion or shunning
- Any conduct that creates a climate of fear, hostility, or humiliation

## Sexual Harassment

Sexual harassment is a form of discrimination based on sex. It includes unwelcome sexual advances, requests for sexual favors, and other verbal or physical harassment of a sexual nature. Sexual harassment can occur regardless of the genders involved and includes behavior that is:
- Made explicitly or implicitly a condition of employment
- Used to make employment decisions affecting the employee
- Creates an intimidating, hostile, or offensive work environment

## Reporting Harassment

If you experience or witness harassment, you are encouraged to report it immediately to your manager, the Human Resources Department, or {{CEO_NAME}} if your manager is the subject of the complaint. Reports can be made verbally or in writing. We maintain confidentiality to the extent possible while investigating complaints.

We will investigate all complaints promptly, fairly, and thoroughly. The investigation will be kept as confidential as possible. All employees are expected to cooperate fully in investigations.

## Anti-Retaliation

{{COMPANY_NAME}} will not tolerate retaliation against any employee who in good faith reports harassment or participates in an investigation. Retaliation includes any adverse action taken against an employee for reporting harassment or participating in a complaint investigation.

## Disciplinary Action

Violations of this policy will result in disciplinary action, up to and including termination of employment. All allegations will be taken seriously and investigated thoroughly.`,

  "compensation-benefits": `# Compensation & Benefits

## Compensation Philosophy

{{COMPANY_NAME}} is committed to providing competitive compensation that recognizes the value and contributions of our employees. Our compensation strategy is designed to:
- Attract and retain talented professionals
- Reward performance and contribution
- Ensure fairness and equity across roles and levels
- Reflect industry standards and market conditions

## Salary & Wage Structure

Employees are classified as either salaried or hourly based on their role and responsibilities. Pay rates are determined based on position, experience, qualifications, and market conditions. Salary reviews are conducted annually and may result in adjustments based on performance, tenure, and budget availability.

## Payroll & Tax Withholding

Employees are paid {{PAY_FREQUENCY}}. Pay stubs are provided {{PAY_FREQUENCY}} and include details of gross pay, deductions, and net pay. {{COMPANY_NAME}} withholds federal, state, and local income taxes, Social Security, and Medicare as required by law. Employees may adjust their tax withholding by submitting a new W-4 form to Human Resources.

## Benefits Overview

{{COMPANY_NAME}} provides a comprehensive benefits package designed to support the health, financial security, and well-being of our employees and their families. Benefits include:

### Health Insurance
{{HEALTH_INSURANCE_DETAILS}} Health insurance benefits include medical, dental, and vision coverage. The company contributes a portion of premiums; employees pay their share through payroll deductions.

### Retirement Planning
{{RETIREMENT_DETAILS}} We offer a 401(k) plan with company matching contributions for eligible employees.

### Paid Time Off
Employees receive {{PTO_DAYS}} days of paid time off annually, to be used for vacation, personal time, and sick leave. PTO is accrued {{ACCRUAL_SCHEDULE}} and must be used in accordance with company policy and state law.

### Sick Leave
Employees receive {{SICK_LEAVE}} of paid sick leave annually to be used for personal illness, medical appointments, or caring for family members.

### Parental Leave
{{COMPANY_NAME}} offers {{PARENTAL_LEAVE}} of paid parental leave for eligible employees. Leave may be taken for birth, adoption, or fostering of a child.

### Additional Benefits
- {{BENEFITS_LIST}}

## Benefits Eligibility

Full-time employees are eligible for all company benefits. Part-time employees may be eligible for select benefits based on hours worked. Eligibility typically begins on the first day of the month following 30 days of employment.`,

  "paid-time-off": `# Paid Time Off Policy

## Overview

{{COMPANY_NAME}} believes that a healthy work-life balance is essential for employee wellness and productivity. Our Paid Time Off (PTO) policy provides employees with paid leave to rest, recharge, and attend to personal matters.

## PTO Accrual & Entitlement

Full-time employees accrue {{PTO_DAYS}} days of paid time off annually. Part-time employees accrue PTO on a pro-rata basis. PTO is accrued {{ACCRUAL_SCHEDULE}}.

## Use of PTO

Employees are expected to plan ahead and request PTO in advance. Requests should be submitted to your manager at least {{ADVANCE_NOTICE}} in advance, subject to business needs and department scheduling requirements. Emergency PTO requests should be communicated to your manager as soon as possible.

PTO accruals do not roll over to the next year; unused PTO is forfeited unless otherwise required by state law.

## Holidays

{{COMPANY_NAME}} observes the following company holidays:
- New Year's Day
- Independence Day
- Thanksgiving Day
- Christmas Day
- {{OTHER_HOLIDAYS}}

Employees are not required to work on company holidays and will be paid for the holiday. If an employee is required to work on a holiday, they will receive holiday pay in addition to regular compensation.

## Sick Leave

Employees are provided {{SICK_LEAVE}} of paid sick leave annually to use for personal illness, medical appointments, or caring for a family member. Sick leave may also be used for absences related to domestic violence, sexual assault, or stalking with proper notification.

## Return to Work

If an employee is absent for more than {{UNSCHEDULED_ABSENCE_LIMIT}} consecutive days due to illness, a medical certification may be required before returning to work.`,

  "workplace-safety": `# Workplace Safety & Health

## Commitment to Safety

{{COMPANY_NAME}} is committed to providing a safe and healthful workplace for all employees. We believe that safety is everyone's responsibility and that workplace injuries and illnesses are preventable. This commitment includes:
- Complying with all applicable safety laws and regulations
- Providing safe equipment and work environments
- Training employees on safe work practices
- Investigating accidents and implementing corrective measures
- Encouraging employee reporting of unsafe conditions

## Safety Responsibilities

### Company Responsibilities
{{COMPANY_NAME}} will:
- Maintain equipment and facilities in safe, sanitary condition
- Provide personal protective equipment where necessary
- Provide safety training and instruction
- Investigate all reported hazards and incidents
- Post safety notices and information
- Maintain OSHA records and comply with reporting requirements

### Employee Responsibilities
All employees must:
- Follow all safety rules, procedures, and instructions
- Use all required safety equipment and protective devices
- Report hazards, unsafe conditions, or injuries immediately
- Cooperate with safety investigations
- Participate in safety training programs
- Not engage in horseplay or dangerous behavior
- Keep work areas clean and organized
- Report near-misses and accidents

## Incident Reporting

Any employee who experiences an injury, illness, or accident at work must report it immediately to their manager and Human Resources. Prompt reporting ensures proper medical attention and documentation. Failure to report incidents promptly may affect workers' compensation benefits.

## Substance Abuse Policy

{{COMPANY_NAME}} is committed to maintaining a safe, drug-free workplace. Employees are prohibited from:
- Using, possessing, or distributing illegal drugs
- Being under the influence of illegal drugs while at work
- Using alcohol while at work (except at company events where alcohol is permitted)
- Misusing prescription medications
- Reporting to work impaired by any substance

## Violence Prevention

{{COMPANY_NAME}} has zero tolerance for workplace violence, threats, or threatening behavior. Violence includes physical violence, property damage, threats, intimidation, and harassment. Any employee who engages in violent behavior or makes threats will face disciplinary action, up to and including termination.`,

  "discipline-termination": `# Disciplinary Action & Termination

## Progressive Discipline

{{COMPANY_NAME}} uses a progressive discipline approach to address performance and conduct issues. In most cases, employees will receive warnings and opportunities to improve before termination. However, the company reserves the right to skip steps in the progressive discipline process or terminate employment immediately for serious violations.

Typical progressive discipline steps are:
1. **Verbal Warning** - Initial conversation between employee and manager documenting the issue
2. **Written Warning** - Formal documentation of the issue and expectations for improvement
3. **Suspension** - Time away from work to allow for reflection and consideration
4. **Termination** - End of employment relationship

## Grounds for Termination

{{COMPANY_NAME}} may terminate employment for any reason or no reason, with or without cause, as permitted by law. Grounds for immediate termination without progressive discipline include:
- Theft or dishonesty
- Violence or threats of violence
- Gross insubordination
- Operating equipment while under the influence
- Serious breach of confidentiality
- Gross misconduct or violation of company policy
- Criminal behavior
- Failure to maintain required licenses or certifications
- Repeated violations despite warnings

## Termination Procedures

When an employee is terminated, {{COMPANY_NAME}} will:
- Provide the reason(s) for termination
- Discuss final paycheck and accrued benefits
- Collect company property and access credentials
- Explain continuation of benefits (COBRA, etc.)
- Provide separation documentation if applicable
- Discuss references and job descriptions

## Final Paycheck

Employees will receive their final paycheck on the regular pay date. The final paycheck will include compensation for all hours worked and accrued paid time off (to the extent required by state law). Any outstanding company property or overpayments may be deducted from the final paycheck as permitted by law.

## References & Job Descriptions

{{COMPANY_NAME}} will provide employment verification and may provide brief employment references. Final job descriptions and performance evaluations are maintained in personnel files.`,

  "data-security": `# Data Security & Confidentiality

## Information Security

{{COMPANY_NAME}} maintains strict information security practices to protect company data, customer information, and employee privacy. All employees are responsible for protecting the confidentiality and security of information.

## Acceptable Use of Technology

Company-provided equipment (computers, phones, tablets, etc.) and networks are provided for business purposes. Employees must:
- Use company equipment only for authorized business purposes
- Maintain strong passwords and change them regularly
- Never share passwords or access credentials
- Lock computers when away from desk
- Not install unauthorized software or apps
- Not visit inappropriate websites
- Not send sensitive data over unsecured networks
- Report lost or stolen equipment immediately

## Email & Communication

Email and other electronic communications are company property and may be monitored. Employees should have no expectation of privacy in their use of company systems. {{COMPANY_NAME}} may monitor communications to:
- Ensure compliance with policies
- Protect company interests
- Investigate misconduct
- Comply with legal obligations

## Confidential Information

Employees must protect confidential company information including:
- Trade secrets and business methods
- Financial and performance data
- Customer lists and information
- Product development plans
- Strategic plans and forecasts
- Proprietary processes and systems

Unauthorized disclosure of confidential information may result in disciplinary action, up to and including termination, and may subject the employee to legal liability.

## Data Privacy & Compliance

{{COMPANY_NAME}} complies with applicable data protection laws including GDPR, CCPA, and state privacy laws. All employees must comply with these laws and company data privacy policies.`,

  "professional-development": `# Professional Development & Training

## Learning Culture

{{COMPANY_NAME}} is committed to investing in the professional development and growth of our employees. We believe that continuous learning creates better employees, strengthens our organization, and promotes career advancement.

## Training Programs

{{COMPANY_NAME}} provides:
- Onboarding and orientation training for new employees
- Job-specific training and skill development
- Compliance training (harassment, safety, data protection, etc.)
- Leadership and management training
- Team building and professional skills workshops

Participation in required training programs is mandatory. Attendance is tracked and documented in personnel files.

## Learning & Development Budget

Eligible employees may receive an annual learning budget to pursue professional development opportunities including:
- External courses and certifications
- Conferences and seminars
- Books and educational materials
- Online learning platforms
- Professional memberships

Requests should be submitted to your manager for approval. The company retains the right to require reimbursement if an employee leaves {{COMPANY_NAME}} within {{CLAWBACK_PERIOD}} of completing a funded training program.

## Tuition Reimbursement

{{COMPANY_NAME}} may offer tuition reimbursement for employees pursuing degrees or certifications relevant to their role. Tuition reimbursement is subject to approval, budget availability, and agreement to remain with the company for a specified period.

## Performance Reviews & Feedback

All employees receive annual performance reviews with their manager. These reviews provide an opportunity to:
- Assess performance against job expectations
- Discuss strengths and areas for improvement
- Set goals for the upcoming year
- Discuss career development opportunities
- Identify training and development needs

Feedback is also provided throughout the year during regular one-on-one meetings.`,

  "remote-work-policy": `# Remote Work Policy

## Remote Work Eligibility

{{COMPANY_NAME}} offers {{WORK_MODEL}} work arrangements to eligible employees based on business needs and role requirements. Remote work is a privilege, not a right, and is granted at the discretion of management.

## Remote Work Expectations

Employees working remotely must:
- Maintain productivity and meet all performance expectations
- Be available during core business hours
- Participate in meetings and team activities
- Maintain confidentiality and data security
- Create a professional workspace free from distractions
- Communicate regularly with their manager and team
- Attend in-person meetings and events as required

## Equipment & Supplies

{{COMPANY_NAME}} will provide:
{{EQUIPMENT_PROVIDED}}

Employees are responsible for:
- Maintaining adequate internet connectivity
- Securing their work area
- Protecting company property
- Reporting technical issues promptly

## Remote Work Stipend

{{REMOTE_STIPEND_AMOUNT}} Eligible remote workers may receive a remote work stipend ({{STIPEND_FREQUENCY}}) to offset home office expenses.

## Communication Tools

Remote employees must use {{COMMUNICATION_TOOLS}} for team communication and collaboration. Managers will schedule regular check-ins to maintain communication and support.

## Performance Management

Remote employees are held to the same performance standards as on-site employees. Performance is evaluated based on results and contributions, not hours in seat or visibility in the office.`,

  "complaint-resolution": `# Complaint & Grievance Resolution

## Open Door Policy

{{COMPANY_NAME}} maintains an open-door policy encouraging employees to discuss concerns, complaints, and grievances with their manager or Human Resources. We believe that most issues can be resolved through open communication and dialogue.

## Complaint Procedures

### Step 1: Informal Discussion
Employees should first attempt to resolve issues through informal discussion with their manager or the involved party. Many issues can be resolved through direct communication and mutual understanding.

### Step 2: Formal Complaint
If informal resolution is unsuccessful, employees may file a formal complaint with Human Resources. The complaint should be submitted in writing and should include:
- Description of the issue
- Parties involved
- Dates and times of incidents
- Names of potential witnesses
- Previous attempts to resolve the issue
- Desired resolution

### Step 3: Investigation
Human Resources will investigate the complaint promptly and fairly. The investigation will be kept as confidential as possible. Employees are expected to cooperate fully in investigations.

### Step 4: Resolution
After investigation, {{COMPANY_NAME}} will determine appropriate resolution and communicate findings to relevant parties (respecting confidentiality to the extent possible).

## Anti-Retaliation

{{COMPANY_NAME}} will not tolerate retaliation against any employee who reports concerns or participates in an investigation in good faith. Retaliation may include negative performance reviews, suspension, demotion, or other adverse action.

## Escalation

Employees who are unsatisfied with resolution at any step may escalate the complaint to {{CEO_NAME}} or request further review.`,

  "legal-compliance": `# Legal Compliance & Disclaimers

## At-Will Employment

Employment with {{COMPANY_NAME}} is at-will, which means that either the employee or the company may terminate the employment relationship at any time, for any reason, or for no reason, with or without cause, and with or without notice, as permitted by law.

## Policy Changes

{{COMPANY_NAME}} reserves the right to change, modify, or discontinue any policy, benefit, or practice at any time with or without notice. This handbook does not create a contract of employment and does not guarantee employment for any specific duration.

## Handbook Not a Contract

This handbook is an informational document designed to help employees understand company policies and procedures. It is not a contract of employment and does not create any contractual rights or obligations.

## Compliance with Laws

All employees must comply with applicable federal, state, and local laws. Where company policy is more restrictive than the law, the more restrictive provision applies. Where the law is more restrictive than company policy, the law applies.

## Legal Disclaimer

{{LEGAL_DISCLAIMER}}

This handbook was prepared based on information available as of {{HANDBOOK_DATE}}. While every effort has been made to ensure accuracy, {{COMPANY_NAME}} does not guarantee the accuracy, completeness, or applicability of the information contained herein.`,
};

/**
 * Fills a template by replacing all {{PLACEHOLDER}} variables with values from config
 * @param template The template string with {{PLACEHOLDER}} syntax
 * @param config The handbook configuration
 * @returns The filled template string
 */
export function fillTemplate(template: string, config: HandbookConfig): string {
  let filled = template;

  // Company info placeholders
  filled = filled.replace(/{{COMPANY_NAME}}/g, config.company.name);
  filled = filled.replace(/{{INDUSTRY}}/g, config.company.industry);
  filled = filled.replace(/{{COMPANY_SIZE}}/g, config.company.size);
  filled = filled.replace(/{{FOUNDED_YEAR}}/g, config.company.founded);
  filled = filled.replace(/{{LOCATION}}/g, config.company.location);
  filled = filled.replace(/{{WEBSITE}}/g, config.company.website);

  // Culture placeholders
  filled = filled.replace(/{{MISSION}}/g, config.culture.mission);
  filled = filled.replace(/{{VISION}}/g, config.culture.vision);
  filled = filled.replace(/{{CEO_NAME}}/g, config.culture.ceoName);
  filled = filled.replace(/{{VALUES}}/g, config.culture.values.join(", "));

  // Fill individual values if present
  config.culture.values.forEach((value, index) => {
    filled = filled.replace(
      new RegExp(`{{VALUE_${index + 1}}}`, "g"),
      value
    );
  });

  // Employment details
  filled = filled.replace(/{{WORK_MODEL}}/g, config.employment.workModel);
  filled = filled.replace(/{{WORK_SCHEDULE}}/g, config.employment.workSchedule);
  filled = filled.replace(/{{DRESS_CODE}}/g, config.employment.dressCode);
  filled = filled.replace(/{{PROBATION_PERIOD}}/g, config.employment.probationPeriod);
  filled = filled.replace(/{{NOTICE_PERIOD}}/g, config.employment.noticePeriod);
  filled = filled.replace(/{{OVERTIME_POLICY}}/g, config.employment.overtimePolicy);

  // Benefits placeholders
  const benefitsList = [
    config.benefits.healthInsurance && "Health Insurance",
    config.benefits.dentalVision && "Dental & Vision",
    config.benefits.retirement401k && "401(k) Retirement Plan",
    config.benefits.remoteStipend && "Remote Work Stipend",
    config.benefits.learningBudget && "Learning & Development Budget",
    config.benefits.gymMembership && "Gym Membership",
    config.benefits.stockOptions && "Stock Options",
    config.benefits.customBenefits,
  ]
    .filter(Boolean)
    .join(", ");

  filled = filled.replace(/{{BENEFITS_LIST}}/g, benefitsList);
  filled = filled.replace(/{{PTO_DAYS}}/g, config.benefits.paidTimeOff);
  filled = filled.replace(/{{SICK_LEAVE}}/g, config.benefits.sickLeave);
  filled = filled.replace(/{{PARENTAL_LEAVE}}/g, config.benefits.parentalLeave);

  // Custom content
  filled = filled.replace(
    /{{LEGAL_DISCLAIMER}}/g,
    config.customContent.legalDisclaimer || "No legal disclaimer provided."
  );

  // Additional placeholders with defaults
  filled = filled.replace(/{{HANDBOOK_DATE}}/g, new Date().toLocaleDateString());
  filled = filled.replace(/{{PAY_FREQUENCY}}/g, "biweekly");
  filled = filled.replace(/{{ACCRUAL_SCHEDULE}}/g, "monthly");
  filled = filled.replace(/{{ADVANCE_NOTICE}}/g, "two weeks");
  filled = filled.replace(/{{UNSCHEDULED_ABSENCE_LIMIT}}/g, "three days");
  filled = filled.replace(/{{CLAWBACK_PERIOD}}/g, "one year");
  filled = filled.replace(/{{STIPEND_FREQUENCY}}/g, "monthly");
  filled = filled.replace(/{{REMOTE_STIPEND_AMOUNT}}/g, "$50");
  filled = filled.replace(
    /{{EQUIPMENT_PROVIDED}}/g,
    "Laptop, monitor, keyboard, mouse, and any necessary software"
  );
  filled = filled.replace(
    /{{COMMUNICATION_TOOLS}}/g,
    "Slack, email, Zoom, and shared project management tools"
  );
  filled = filled.replace(/{{HEALTH_INSURANCE_DETAILS}}/g, "Comprehensive health insurance coverage");
  filled = filled.replace(/{{RETIREMENT_DETAILS}}/g, "A 401(k) retirement savings plan");

  return filled;
}

/**
 * Gets the template for a given section ID
 * @param sectionId The section ID
 * @returns The template string or undefined
 */
function getTemplate(sectionId: string): string | undefined {
  const templateId = sectionId.toLowerCase().replace(/\s+/g, "-");
  return HANDBOOK_TEMPLATES[templateId];
}

/**
 * Generates a default handbook from templates for sections
 * @param config The handbook configuration
 * @returns A GeneratedHandbook with template-based content
 */
export function getDefaultHandbook(config: HandbookConfig): GeneratedHandbook {
  const enabledSections = config.sections.filter((s) => s.enabled);

  const sections: GeneratedSection[] = enabledSections
    .map((section, index) => {
      const template = getTemplate(section.id);
      const content = template
        ? fillTemplate(template, config)
        : `# ${section.title}\n\n${section.description}\n\nContent for this section will be generated based on your handbook configuration.`;

      return {
        id: section.id,
        title: section.title,
        content,
        order: index,
      };
    });

  const wordCount = sections.reduce(
    (count, section) => count + section.content.split(/\s+/).length,
    0
  );

  return {
    id: `handbook-${Date.now()}`,
    title: `${config.company.name} Employee Handbook`,
    sections,
    metadata: {
      generatedAt: new Date().toISOString(),
      companyName: config.company.name,
      tone: config.culture.toneOfVoice,
      wordCount,
    },
  };
}
