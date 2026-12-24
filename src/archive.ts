import { github, projects } from './profile'

type Entry = [name: string, repo: string, type: string, description: string, stack: string[]]

const entries: Entry[] = [
  ['Astrophysics data analysis', 'Indian-Space-Academy-Internship', 'Data analysis',
    'Use statistical models to estimate galaxy cluster masses and the Hubble constant in three Indian Space Academy notebooks.', ['Python', 'Regression', 'Jupyter']],
  ['Software bug prediction', 'SOFTWARE-BUG-PREDICTION', 'Machine learning',
    'Compare rule-based software metrics with models that predict which components are likely to contain faults.', ['Python', 'Pandas', 'Scikit-learn']],
  ['Market basket analysis', 'Association-Rule-Mining-Using-the-Apriori-Algorithm-for-Market-Basket-Analysis', 'Data analysis',
    'Find items frequently purchased together in grocery, electronics and pharmacy transactions. Compare rules by support and confidence.', ['Apriori', 'Association rules']],
  ['Credit card fraud analysis', 'Smote-Credit-Card-Fraud-Analysis', 'Machine learning',
    'Explore how oversampling the minority class affects a classifier trained on imbalanced transaction data.', ['SMOTE', 'Classification', 'Jupyter']],
  ['India air quality', 'INDIA-AIR-QUALITY', 'Data analysis',
    'Explore air quality observations in India in a notebook that brings the data preparation and analysis together.', ['Python', 'Jupyter']],
  ['Admissions assistant', 'EDUNET-PROJECT', 'Applied AI',
    'Build conversational flows for prospective students, with text preprocessing and API integrations for admissions questions.', ['IBM watsonx Assistant', 'NLP']],
  ['Intruder detection study', 'MAJOR-PROJECT-1', 'Machine learning',
    'Compare a convolutional classifier with a version that adds local texture features on CrowdHuman and Open Images data.', ['OpenCV', 'YOLOv8', 'CNN']],
  ['Handwritten digit recognition', 'MINI-PROJECT', 'Machine learning',
    'Compare image classification models on MNIST and CIFAR-10 using experiment tables and visual summaries.', ['TensorFlow', 'MNIST', 'CIFAR-10']],
  ['Chest X-ray classification', 'Chest-X-Ray-Images', 'Machine learning',
    'An academic experiment using a convolutional network to classify images from a pneumonia research dataset.', ['Computer vision', 'CNN', 'Jupyter']],
  ['House prices with regression', 'HOUSE-PRICES-PREDICTION', 'Machine learning',
    'Model residential sale prices using regression techniques in a Jupyter notebook.', ['Regression', 'Jupyter']],
  ['House prices with a neural network', 'ANN-Capstone-Project', 'Machine learning',
    'Use an artificial neural network to estimate house prices in a separate capstone experiment.', ['Neural networks', 'Python']],
  ['Chess Bot', 'Chess-Bot', 'Applied AI',
    'Explore the Python code and board view for a chess-playing bot in a notebook.', ['Python', 'Jupyter']],
  ['Data science capstones', 'Marwadi-University-Data-Science-Capstone-Projects', 'Data analysis',
    'Browse university notebooks on feature engineering, numerical computing and data mining.', ['NumPy', 'Python', 'Jupyter']],
  ['Feature engineering experiments', 'AFAME-TECHNOLOGIES-PROJECT', 'Machine learning',
    'Two internship notebooks covering feature engineering, model training and parameter tuning.', ['TensorFlow', 'Scikit-learn']],
  ['Spreadsheet dashboard', 'DASHBOARD-DATA-ANALYSIS-USING-SPREADSHEET', 'Data analysis',
    'A second-year visualization project built as an Excel workbook. Download the spreadsheet to explore its dashboard.', ['Excel', 'Visualization']],
  ['Smart Clinic', 'Smart-Clinic', 'Software',
    'Explore a clinic application with a Java backend, frontend, database schema and Docker setup.', ['Java', 'SQL', 'Docker']],
  ['Code Craft Hub', 'Code-Craft-Hub', 'Software',
    'A course management API with separate Java classes for the course model, service and controller.', ['Java', 'Spring Boot']],
  ['AI assessment extraction', 'AIAssessmentExtractionTool', 'Software',
    'A TypeScript interface for extracting assessment content, with design files and frontend source in the repository.', ['TypeScript', 'Figma']],
  ['Image feature extraction', 'DRDO-INTERNSHIP-PROJECT', 'Machine learning',
    'An internship notebook combining principal component analysis, singular value decomposition and nearest-neighbor classification.', ['PCA', 'SVD', 'KNN']],
  ['Ransomware classification', 'RANSOMWARE-DETECTION-USING-LSTM-AND-CNN', 'Machine learning',
    'Compare convolutional and recurrent networks for defensive malware classification in two research notebooks.', ['CNN', 'LSTM', 'BiLSTM']],
]

export const archive = entries.map(([name, repo, type, summary, stack]) => ({
  name, repo: github + '/' + repo, type, summary, stack,
}))

export const totalProjects = projects.length + archive.length
export const liveCount = projects.filter(p => p.demo).length
