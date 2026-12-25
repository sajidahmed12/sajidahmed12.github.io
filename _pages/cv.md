---
layout: archive
title: "CV/Resume"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<div class="page__content" markdown="1">

Download my full CV/Resume [here (PDF)]({{ base_path }}/files/Md_Sajid_Ahmed_CV.pdf).

Education
======
<div class="cv-list" markdown="1">

- <span class="cv-date">2026 – Present</span> **Ph.D. in Computer Science**, [University of Kentucky](https://www.uky.edu/), Lexington, KY  
  Advisor: [Dr. Ruiquan Huang](https://ruiquan5514.github.io/)
- <span class="cv-date">2019</span> **B.Sc. in Computer Science and Engineering**, [North South University](https://www.northsouth.edu), Dhaka, Bangladesh  
  Thesis: *Road Crack Segmentation with Driving Assistance and Real-time Feedback System*

</div>

Work Experience
======
<div class="cv-list" markdown="1">

- <span class="cv-date">2026 – Present</span> **Graduate Research Assistant**, University of Kentucky  
  Advisor: [Dr. Ruiquan Huang](https://ruiquan5514.github.io/)
  - Research on weight-space learning, LoRA generation, generative modeling, and large language models (LLMs).
  - Developing computationally efficient and scalable approaches to model adaptation, parameter generation, and inference.
  - First-author paper *STAGE: Scaling Task-Specific LoRA Generation from Few-Shot Examples*, accepted at ICLR 2027.

- <span class="cv-date">Nov 2022</span> **Machine Learning Engineer**, [AlterSense Limited](https://www.altersense.com/)
  - Proposed and designed an overall service architecture for industrial process automation systems in the RMG sector.
  - Developed multiple machine learning models for RMG workers' activity monitoring and improved the average precision by 30%.
  - Developed a continuous CI/CD ML model validation pipeline to ensure the trained models' reliability and scalability in production.
  - Built and tested semi-automated ML pipelines on distributed servers for containerized applications using Docker and Kubernetes.

- <span class="cv-date">May 2022</span> **Research Fellow**, [Fatima Fellowship](https://www.fatimafellowship.com/)
  - Worked on "Emerging Number Format Effect on ML Runtime Performance" under the supervision of [Dr. Abdulrahman Mahmoud](https://ma3mool.github.io/).

- <span class="cv-date">Sep 2019</span> **Lab Instructor**, [North South University](https://www.northsouth.edu), Department of ECE
  - Delivered lectures on lab topics to help students better understand the lab sessions.
  - Prepared and delivered lab manuals for each course to conduct lab assessments in every class.
  - Courses taught: CSE311L Database Systems Lab, Computer Architecture Lab, Digital Logic Design Lab, Object-Oriented Programming Lab.

</div>

Skills
======
- **Programming:** Python, C/C++, Java, Bash, LaTeX, Markdown
- **Frameworks:** PyTorch, OpenCV, NumPy, Pandas, SciPy, PIL, Matplotlib, Seaborn, Scikit-learn, Streamlit, NLTK
- **Web Backend:** FastAPI, REST Framework
- **Databases & Messaging:** Redis Streams, ZeroMQ, MySQL, MongoDB
- **Scraping:** Beautiful Soup, Selenium
- **Utilities:** Git, Docker, FFmpeg, RedisInsight, Label Studio, MS Office, Draw.io
- **Simulation Software:** Logisim-Evo, Proteus, MARS MIPS Simulator, MATLAB Simulink, COMSOL Multiphysics, Quartus Prime
- **Operating Systems:** Windows, Linux

Publications
======
1. **Md Sajid Ahmed**, Chenjia Li, Jiaqi Wang, Ruiquan Huang. *STAGE: Scaling Task-Specific LoRA Generation from Few-Shot Examples.* ICLR 2027. [[arXiv]](https://arxiv.org/abs/2612.32024) [[Project Page]](/STAGE/)
2. Moghis Fereidouni, **Md Sajid Ahmed**, Adib Mosharrof, A.B. Siddique. *Improving Multi-turn Task Completion in Task-Oriented Dialog Systems via Prompt Chaining and Fine-Grained Feedback.* ICSC 2026. [[PDF]](https://arxiv.org/abs/2502.13298)
3. **Md Sajid Ahmed**, Tanvir Tazul Islam\*, Md Hassanuzzaman, Syed Athar Bin Amir, Tanzilur Rahman. *Blood Glucose Level Regression for Smartphone PPG Signals Using Machine Learning.* Applied Sciences (MDPI), 2021. [[PDF]](https://www.mdpi.com/2076-3417/11/2/618)
4. Mahbuba Tasmin, Taoseef Ishtiak, et al., **Md Sajid Ahmed**, et al. *A Comparative Study of Classifiers on Human Activity Recognition by Different Feature Engineering Techniques.* IEEE IS 2020. [[PDF]](https://ieeexplore.ieee.org/document/9199934)
5. **Md Sajid Ahmed**, Taoseef Ishtiak\*, Mehreen Hossain Anila, Tanjila Farah. *A Convolutional Neural Network Approach for Road Anomalies Detection in Bangladesh with Image Thresholding.* WorldS4 2019. [[PDF]](https://ieeexplore.ieee.org/document/8903936)

\* denotes equal contribution. See the [publications page]({{ base_path }}/publications/) for details.

Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

</div>
