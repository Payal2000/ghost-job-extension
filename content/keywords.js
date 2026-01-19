// Ghost Job Filter - Comprehensive Keywords Database
// Categories: Technical, Data, Business, Pharma/Healthcare, Science/Math, Requirements, Soft Skills, Benefits, Sponsorship

const KEYWORDS = {
  // === TECHNICAL / SOFTWARE / IT ===
  technical: [
    // Programming Languages
    'javascript', 'typescript', 'python', 'java', 'c\\+\\+', 'c#', 'ruby', 'go', 'golang', 'rust', 'php', 'swift', 'kotlin', 'scala', 'perl',
    'r\\b', 'matlab', 'julia', 'haskell', 'erlang', 'elixir', 'clojure', 'f#', 'vb\\.net', 'cobol', 'fortran', 'lua', 'dart', 'groovy',
    'objective-c', 'assembly', 'solidity', 'vyper', 'move', 'cairo',

    // Frontend
    'react', 'angular', 'vue', 'svelte', 'next\\.?js', 'nuxt', 'gatsby', 'remix', 'astro', 'solid\\.?js', 'qwik',
    'html', 'css', 'sass', 'scss', 'less', 'tailwind', 'bootstrap', 'material.ui', 'chakra', 'styled.components',
    'webpack', 'vite', 'rollup', 'parcel', 'esbuild', 'turbopack', 'babel', 'postcss',
    'redux', 'mobx', 'zustand', 'recoil', 'jotai', 'xstate', 'tanstack', 'react.query',
    'storybook', 'chromatic', 'figma', 'sketch', 'adobe.xd', 'invision',

    // Backend
    'node\\.?js', 'express', 'fastify', 'nest\\.?js', 'koa', 'hapi',
    'django', 'flask', 'fastapi', 'tornado', 'pyramid', 'bottle',
    'spring', 'spring.boot', 'quarkus', 'micronaut', 'dropwizard', 'vert\\.x',
    'rails', 'sinatra', 'hanami', 'laravel', 'symfony', 'codeigniter', 'yii',
    'asp\\.net', '\\.net.core', 'blazor', 'gin', 'echo', 'fiber', 'chi',
    'phoenix', 'actix', 'axum', 'rocket', 'warp',

    // Databases
    'sql', 'nosql', 'postgresql', 'postgres', 'mysql', 'mariadb', 'oracle', 'sql.server', 'mssql',
    'mongodb', 'dynamodb', 'cassandra', 'couchdb', 'couchbase', 'firestore', 'fauna',
    'redis', 'memcached', 'elasticsearch', 'opensearch', 'solr', 'meilisearch', 'algolia',
    'neo4j', 'arangodb', 'dgraph', 'tigergraph', 'neptune',
    'influxdb', 'timescaledb', 'questdb', 'clickhouse', 'druid',
    'snowflake', 'redshift', 'bigquery', 'databricks', 'synapse',
    'sqlite', 'duckdb', 'cockroachdb', 'planetscale', 'supabase', 'neon',

    // Cloud & Infrastructure
    'aws', 'amazon.web.services', 'azure', 'gcp', 'google.cloud', 'alibaba.cloud', 'oracle.cloud', 'ibm.cloud',
    'ec2', 's3', 'lambda', 'ecs', 'eks', 'fargate', 'rds', 'aurora', 'sqs', 'sns', 'kinesis', 'cloudfront',
    'cloudformation', 'cdk', 'sam', 'amplify', 'cognito', 'api.gateway',
    'docker', 'kubernetes', 'k8s', 'openshift', 'rancher', 'nomad', 'swarm',
    'terraform', 'pulumi', 'crossplane', 'ansible', 'chef', 'puppet', 'saltstack',
    'jenkins', 'gitlab.ci', 'github.actions', 'circleci', 'travis', 'teamcity', 'bamboo', 'argo',
    'prometheus', 'grafana', 'datadog', 'new.relic', 'splunk', 'elastic', 'dynatrace', 'sumologic',
    'nginx', 'apache', 'haproxy', 'traefik', 'envoy', 'istio', 'linkerd', 'consul',
    'vault', 'keycloak', 'okta', 'auth0', 'aws.iam',
    'cloudflare', 'fastly', 'akamai', 'vercel', 'netlify', 'heroku', 'railway', 'render', 'fly\\.io',

    // DevOps & SRE
    'devops', 'sre', 'site.reliability', 'platform.engineer', 'infrastructure',
    'ci/cd', 'continuous.integration', 'continuous.deployment', 'continuous.delivery',
    'gitops', 'devsecops', 'mlops', 'aiops', 'dataops', 'finops',
    'observability', 'monitoring', 'logging', 'tracing', 'alerting',
    'incident.management', 'on-call', 'runbook', 'postmortem', 'chaos.engineering',

    // Version Control & Collaboration
    'git', 'github', 'gitlab', 'bitbucket', 'azure.devops', 'svn', 'mercurial',
    'jira', 'confluence', 'notion', 'linear', 'asana', 'monday', 'trello', 'clickup',

    // API & Integration
    'rest', 'restful', 'graphql', 'grpc', 'soap', 'websocket', 'webhooks',
    'openapi', 'swagger', 'postman', 'insomnia', 'api.gateway', 'apigee', 'kong', 'tyk',
    'oauth', 'jwt', 'saml', 'oidc', 'api.key',
    'kafka', 'rabbitmq', 'activemq', 'pulsar', 'nats', 'zeromq', 'mqtt',
    'etl', 'elt', 'airflow', 'dagster', 'prefect', 'luigi', 'nifi', 'fivetran', 'airbyte', 'stitch',

    // Testing
    'jest', 'mocha', 'jasmine', 'vitest', 'cypress', 'playwright', 'selenium', 'puppeteer',
    'pytest', 'unittest', 'nose', 'robot.framework',
    'junit', 'testng', 'mockito', 'spock',
    'rspec', 'minitest', 'capybara',
    'postman', 'newman', 'k6', 'locust', 'jmeter', 'gatling', 'artillery',
    'sonarqube', 'codeclimate', 'codecov', 'coveralls',
    'tdd', 'bdd', 'unit.test', 'integration.test', 'e2e', 'end-to-end',

    // Security
    'cybersecurity', 'infosec', 'appsec', 'devsecops', 'penetration.testing', 'pentest',
    'owasp', 'sast', 'dast', 'iast', 'rasp', 'sca',
    'siem', 'soar', 'xdr', 'edr', 'ndr', 'ids', 'ips',
    'zero.trust', 'sso', 'mfa', '2fa', 'pki', 'ssl', 'tls', 'encryption',
    'vulnerability', 'cve', 'cwe', 'threat.modeling', 'risk.assessment',
    'soc', 'security.operations', 'incident.response', 'forensics',
    'compliance', 'gdpr', 'hipaa', 'pci.dss', 'sox', 'fedramp', 'iso.27001', 'nist',

    // Mobile
    'ios', 'android', 'react.native', 'flutter', 'xamarin', 'ionic', 'cordova', 'capacitor',
    'swiftui', 'uikit', 'jetpack.compose', 'kotlin.multiplatform', 'kmp',
    'xcode', 'android.studio', 'app.store', 'play.store', 'testflight',

    // Architecture
    'microservices', 'monolith', 'serverless', 'event-driven', 'cqrs', 'event.sourcing',
    'domain-driven', 'ddd', 'clean.architecture', 'hexagonal', 'onion.architecture',
    'api-first', 'contract-first', 'design.patterns', 'solid.principles',
    'scalability', 'high.availability', 'fault.tolerance', 'distributed.systems',
    'load.balancing', 'caching', 'cdn', 'edge.computing',
    'saas', 'paas', 'iaas', 'faas', 'baas',

    // Emerging Tech
    'blockchain', 'web3', 'smart.contracts', 'defi', 'nft', 'dao', 'cryptocurrency',
    'ethereum', 'solana', 'polygon', 'avalanche', 'cosmos', 'polkadot',
    'metaverse', 'vr', 'ar', 'xr', 'mixed.reality', 'unity', 'unreal.engine',
    'iot', 'internet.of.things', 'embedded', 'firmware', 'rtos', 'arduino', 'raspberry.pi',
    'quantum.computing', 'quantum', 'qiskit', 'cirq',
    'edge.ai', 'tinyml', 'federated.learning'
  ],

  // === DATA / AI / ML ===
  data: [
    // Data Engineering
    'data.engineer', 'data.engineering', 'data.pipeline', 'data.warehouse', 'data.lake', 'data.lakehouse',
    'etl', 'elt', 'data.integration', 'data.modeling', 'dimensional.modeling', 'star.schema', 'snowflake.schema',
    'batch.processing', 'stream.processing', 'real-time', 'near.real-time',
    'apache.spark', 'pyspark', 'spark.sql', 'spark.streaming',
    'apache.flink', 'apache.beam', 'apache.storm', 'apache.samza',
    'apache.kafka', 'kafka.streams', 'ksqldb', 'confluent',
    'apache.airflow', 'dagster', 'prefect', 'luigi', 'argo.workflows', 'kubeflow.pipelines',
    'dbt', 'data.build.tool', 'great.expectations', 'monte.carlo', 'data.quality',
    'delta.lake', 'apache.iceberg', 'apache.hudi', 'parquet', 'avro', 'orc',

    // Data Analysis & BI
    'data.analyst', 'data.analysis', 'business.intelligence', 'bi.developer',
    'tableau', 'power.bi', 'looker', 'metabase', 'superset', 'redash', 'mode', 'sisense', 'qlik', 'domo',
    'excel', 'google.sheets', 'pivot.tables', 'vlookup', 'power.query', 'dax',
    'sql', 'advanced.sql', 'window.functions', 'ctes', 'recursive.queries',
    'data.visualization', 'dashboards', 'reporting', 'kpis', 'metrics', 'analytics',
    'a/b.testing', 'experimentation', 'statistical.analysis', 'hypothesis.testing',

    // Data Science
    'data.scientist', 'data.science', 'applied.scientist', 'research.scientist',
    'python', 'r\\b', 'julia', 'sas', 'spss', 'stata',
    'pandas', 'numpy', 'scipy', 'polars', 'dask', 'vaex', 'modin',
    'scikit-learn', 'sklearn', 'xgboost', 'lightgbm', 'catboost', 'h2o',
    'statsmodels', 'pymc', 'stan', 'prophet', 'arima', 'time.series',
    'matplotlib', 'seaborn', 'plotly', 'bokeh', 'altair', 'd3\\.js',
    'jupyter', 'jupyterlab', 'colab', 'kaggle', 'databricks.notebooks',

    // Machine Learning
    'machine.learning', 'ml', 'deep.learning', 'dl', 'neural.network',
    'supervised.learning', 'unsupervised.learning', 'reinforcement.learning', 'rl',
    'classification', 'regression', 'clustering', 'dimensionality.reduction',
    'feature.engineering', 'feature.selection', 'feature.store', 'feast',
    'model.training', 'hyperparameter.tuning', 'cross.validation', 'model.selection',
    'ensemble.methods', 'random.forest', 'gradient.boosting', 'neural.networks',
    'tensorflow', 'keras', 'pytorch', 'jax', 'flax', 'mxnet', 'caffe', 'theano',
    'onnx', 'tensorrt', 'openvino', 'coreml', 'tflite',
    'mlflow', 'wandb', 'weights.biases', 'neptune', 'comet', 'sacred',
    'kubeflow', 'mlrun', 'seldon', 'bentoml', 'ray', 'dask-ml',
    'sagemaker', 'vertex.ai', 'azure.ml', 'databricks.ml',

    // AI / Deep Learning
    'artificial.intelligence', 'ai', 'cognitive', 'intelligent.systems',
    'computer.vision', 'cv', 'image.recognition', 'object.detection', 'image.segmentation',
    'opencv', 'pillow', 'torchvision', 'detectron', 'yolo', 'resnet', 'vgg', 'efficientnet',
    'natural.language.processing', 'nlp', 'text.mining', 'sentiment.analysis', 'named.entity',
    'transformers', 'bert', 'gpt', 'llm', 'large.language.model', 'llama', 'mistral', 'claude', 'gemini',
    'huggingface', 'langchain', 'llamaindex', 'vector.database', 'pinecone', 'weaviate', 'milvus', 'qdrant', 'chroma',
    'rag', 'retrieval.augmented', 'fine-tuning', 'prompt.engineering', 'few-shot', 'zero-shot',
    'speech.recognition', 'asr', 'text-to-speech', 'tts', 'whisper', 'wav2vec',
    'generative.ai', 'diffusion.models', 'stable.diffusion', 'midjourney', 'dall-e', 'gan',
    'recommendation.systems', 'collaborative.filtering', 'content-based',
    'anomaly.detection', 'fraud.detection', 'predictive.maintenance',
    'robotics', 'autonomous', 'self-driving', 'perception', 'planning', 'control',

    // MLOps
    'mlops', 'ml.engineering', 'ml.infrastructure', 'model.deployment', 'model.serving',
    'model.monitoring', 'model.drift', 'data.drift', 'concept.drift',
    'a/b.testing', 'shadow.deployment', 'canary.deployment', 'blue-green',
    'feature.store', 'model.registry', 'experiment.tracking', 'model.versioning',
    'ci/cd.for.ml', 'ml.pipeline', 'automated.ml', 'automl'
  ],

  // === BUSINESS / PRODUCT / MANAGEMENT ===
  business: [
    // Product Management
    'product.manager', 'product.management', 'product.owner', 'product.lead',
    'product.strategy', 'product.roadmap', 'product.vision', 'product.discovery',
    'user.stories', 'acceptance.criteria', 'backlog', 'sprint.planning', 'release.planning',
    'mvp', 'minimum.viable', 'product-market.fit', 'pmf', 'go-to-market', 'gtm',
    'customer.discovery', 'user.research', 'customer.interviews', 'surveys',
    'competitive.analysis', 'market.research', 'tam', 'sam', 'som',
    'okrs', 'kpis', 'north.star', 'metrics', 'analytics', 'data-driven',
    'a/b.testing', 'experimentation', 'feature.flags', 'rollout',
    'pricing', 'monetization', 'subscription', 'freemium', 'enterprise.sales',

    // Project Management
    'project.manager', 'program.manager', 'delivery.manager', 'scrum.master',
    'agile', 'scrum', 'kanban', 'lean', 'safe', 'less', 'spotify.model',
    'waterfall', 'prince2', 'pmp', 'pmi', 'pmbok',
    'sprint', 'iteration', 'velocity', 'burndown', 'retrospective', 'standup',
    'gantt', 'critical.path', 'milestone', 'dependencies', 'resource.allocation',
    'risk.management', 'stakeholder.management', 'change.management',
    'jira', 'asana', 'monday', 'trello', 'linear', 'clickup', 'notion', 'confluence',

    // Business Analysis
    'business.analyst', 'business.analysis', 'systems.analyst', 'requirements.analyst',
    'requirements.gathering', 'business.requirements', 'functional.requirements', 'brd', 'frd',
    'use.cases', 'user.flows', 'process.mapping', 'bpmn', 'uml',
    'gap.analysis', 'swot', 'pest', 'feasibility.study', 'cost-benefit',
    'data.analysis', 'reporting', 'dashboards', 'insights',

    // UX / Design
    'ux', 'ui', 'user.experience', 'user.interface', 'product.design', 'interaction.design',
    'ux.research', 'usability.testing', 'user.interviews', 'personas', 'journey.mapping',
    'wireframes', 'prototypes', 'mockups', 'high-fidelity', 'low-fidelity',
    'design.systems', 'component.library', 'style.guide', 'brand.guidelines',
    'figma', 'sketch', 'adobe.xd', 'invision', 'framer', 'principle', 'protopie',
    'accessibility', 'wcag', 'a11y', 'inclusive.design',
    'information.architecture', 'ia', 'navigation', 'taxonomy',

    // Marketing & Growth
    'marketing', 'growth', 'growth.hacking', 'demand.generation', 'lead.generation',
    'digital.marketing', 'content.marketing', 'seo', 'sem', 'ppc', 'cpc', 'cpm',
    'social.media', 'email.marketing', 'marketing.automation', 'hubspot', 'marketo', 'pardot',
    'google.analytics', 'ga4', 'mixpanel', 'amplitude', 'segment', 'heap',
    'conversion.rate', 'cro', 'funnel', 'acquisition', 'activation', 'retention', 'referral',
    'brand', 'positioning', 'messaging', 'copywriting', 'content.strategy',
    'customer.acquisition.cost', 'cac', 'lifetime.value', 'ltv', 'churn', 'nps',

    // Sales & Customer Success
    'sales', 'account.executive', 'account.manager', 'business.development', 'bdr', 'sdr',
    'customer.success', 'customer.experience', 'cx', 'client.success',
    'crm', 'salesforce', 'hubspot', 'pipedrive', 'zendesk', 'intercom', 'freshdesk',
    'sales.cycle', 'pipeline', 'quota', 'forecast', 'territory',
    'enterprise.sales', 'saas.sales', 'b2b', 'b2c', 'inside.sales', 'field.sales',
    'onboarding', 'implementation', 'adoption', 'renewal', 'upsell', 'cross-sell',

    // Finance & Operations
    'finance', 'financial.analysis', 'fp&a', 'accounting', 'controller',
    'budgeting', 'forecasting', 'variance.analysis', 'financial.modeling',
    'revenue', 'arr', 'mrr', 'gross.margin', 'ebitda', 'cash.flow', 'burn.rate', 'runway',
    'operations', 'ops', 'business.operations', 'revenue.operations', 'revops',
    'procurement', 'vendor.management', 'contract.management', 'negotiations',
    'erp', 'sap', 'oracle', 'netsuite', 'workday', 'quickbooks',

    // Strategy & Consulting
    'strategy', 'strategic.planning', 'corporate.strategy', 'business.strategy',
    'management.consulting', 'strategy.consulting', 'advisory',
    'market.entry', 'expansion', 'm&a', 'due.diligence', 'integration',
    'transformation', 'digital.transformation', 'change.management', 'organizational.design'
  ],

  // === PHARMA / HEALTHCARE / BIOTECH ===
  pharma: [
    // Drug Development
    'pharmaceutical', 'pharma', 'biotech', 'biotechnology', 'biopharma',
    'drug.discovery', 'drug.development', 'r&d', 'research.and.development',
    'clinical.trials', 'clinical.research', 'clinical.development',
    'phase.i', 'phase.ii', 'phase.iii', 'phase.iv', 'pre-clinical', 'preclinical',
    'fda', 'ema', 'regulatory.affairs', 'regulatory.submission', 'nda', 'bla', 'ind', 'anda',
    'gcp', 'gmp', 'glp', 'good.clinical.practice', 'good.manufacturing',
    'pharmacovigilance', 'drug.safety', 'adverse.events', 'safety.reporting',
    'pharmacokinetics', 'pk', 'pharmacodynamics', 'pd', 'adme', 'toxicology',
    'formulation', 'drug.delivery', 'dosage.form', 'excipients',
    'api', 'active.pharmaceutical', 'small.molecule', 'biologics', 'biosimilars',
    'monoclonal.antibodies', 'mab', 'antibody', 'protein.therapeutics',
    'gene.therapy', 'cell.therapy', 'car-t', 'mrna', 'vaccine',
    'oncology', 'immunology', 'neurology', 'cardiology', 'rare.disease', 'orphan.drug',

    // Healthcare IT
    'healthcare', 'health.tech', 'healthtech', 'digital.health', 'e-health', 'telehealth', 'telemedicine',
    'ehr', 'emr', 'electronic.health.record', 'electronic.medical.record',
    'epic', 'cerner', 'meditech', 'allscripts', 'athenahealth',
    'hl7', 'fhir', 'dicom', 'icd-10', 'cpt', 'snomed', 'loinc', 'rxnorm',
    'hipaa', 'hitech', 'phi', 'protected.health.information', 'baa',
    'clinical.decision.support', 'cds', 'computerized.physician.order.entry', 'cpoe',
    'patient.engagement', 'patient.portal', 'remote.monitoring', 'rpm',
    'claims', 'revenue.cycle', 'rcm', 'medical.billing', 'medical.coding',
    'population.health', 'value-based.care', 'quality.measures', 'hedis',
    'payer', 'provider', 'health.plan', 'health.insurance', 'medicare', 'medicaid',

    // Life Sciences
    'life.sciences', 'bioinformatics', 'computational.biology', 'systems.biology',
    'genomics', 'proteomics', 'metabolomics', 'transcriptomics', 'multi-omics',
    'sequencing', 'ngs', 'next-gen.sequencing', 'rna-seq', 'single-cell',
    'crispr', 'gene.editing', 'synthetic.biology', 'genetic.engineering',
    'molecular.biology', 'cell.biology', 'biochemistry', 'microbiology',
    'assay.development', 'high-throughput.screening', 'hts', 'automation',
    'biomarkers', 'diagnostics', 'companion.diagnostics', 'precision.medicine', 'personalized.medicine',
    'clinical.laboratory', 'lab.information.system', 'lims', 'laboratory.automation',

    // Medical Devices
    'medical.device', 'medtech', 'medical.technology',
    'class.i', 'class.ii', 'class.iii', '510k', 'pma', 'de.novo',
    'quality.management', 'qms', 'iso.13485', 'design.controls', 'dhf', 'dmr',
    'risk.management', 'fmea', 'iso.14971', 'usability.engineering', 'iec.62366',
    'verification', 'validation', 'v&v', 'design.verification', 'design.validation',
    'software.as.medical.device', 'samd', 'iec.62304', 'cybersecurity',
    'implantable', 'wearable', 'diagnostic', 'therapeutic', 'imaging',

    // Clinical Operations
    'clinical.operations', 'clinical.trial.management', 'ctms', 'edc', 'electronic.data.capture',
    'site.management', 'patient.recruitment', 'patient.retention', 'enrollment',
    'monitoring', 'cra', 'clinical.research.associate', 'source.document.verification',
    'data.management', 'medical.writing', 'regulatory.writing', 'csr',
    'biostatistics', 'statistical.analysis.plan', 'sap', 'interim.analysis',
    'cro', 'contract.research.organization', 'sponsor', 'investigator'
  ],

  // === SCIENCE / MATH / RESEARCH ===
  science: [
    // Mathematics & Statistics
    'mathematics', 'statistics', 'applied.mathematics', 'pure.mathematics',
    'linear.algebra', 'calculus', 'differential.equations', 'optimization',
    'probability', 'stochastic', 'bayesian', 'frequentist', 'statistical.inference',
    'hypothesis.testing', 'confidence.interval', 'p-value', 'significance',
    'regression', 'anova', 'multivariate', 'time.series', 'survival.analysis',
    'numerical.methods', 'numerical.analysis', 'simulation', 'monte.carlo',
    'operations.research', 'combinatorics', 'graph.theory', 'discrete.mathematics',
    'cryptography', 'number.theory', 'topology', 'geometry',

    // Physics & Engineering
    'physics', 'applied.physics', 'theoretical.physics', 'computational.physics',
    'quantum.mechanics', 'quantum.physics', 'quantum.computing', 'qubits',
    'thermodynamics', 'fluid.dynamics', 'cfd', 'electromagnetics', 'optics', 'photonics',
    'materials.science', 'nanotechnology', 'semiconductor', 'solid.state',
    'mechanical.engineering', 'electrical.engineering', 'ee', 'chemical.engineering',
    'aerospace', 'automotive', 'robotics', 'mechatronics', 'control.systems',
    'finite.element', 'fea', 'cad', 'cam', 'solidworks', 'autocad', 'catia', 'ansys', 'comsol',
    'signal.processing', 'dsp', 'image.processing', 'control.theory',

    // Chemistry
    'chemistry', 'organic.chemistry', 'inorganic.chemistry', 'analytical.chemistry',
    'physical.chemistry', 'computational.chemistry', 'medicinal.chemistry',
    'spectroscopy', 'chromatography', 'mass.spectrometry', 'nmr', 'hplc', 'gc',
    'synthesis', 'catalysis', 'electrochemistry', 'polymer.chemistry',

    // Research Methods
    'research', 'scientific.research', 'academic.research', 'applied.research',
    'experimental.design', 'hypothesis', 'methodology', 'peer.review', 'publication',
    'literature.review', 'systematic.review', 'meta-analysis',
    'qualitative', 'quantitative', 'mixed.methods', 'longitudinal', 'cross-sectional',
    'lab.techniques', 'protocols', 'reproducibility', 'replication',

    // Quantitative Finance
    'quantitative', 'quant', 'quantitative.analyst', 'quantitative.researcher',
    'algorithmic.trading', 'algo.trading', 'high-frequency', 'hft', 'market.making',
    'derivatives', 'options', 'futures', 'swaps', 'fixed.income', 'equities',
    'risk.modeling', 'var', 'value.at.risk', 'stress.testing', 'backtesting',
    'portfolio.optimization', 'asset.allocation', 'factor.models', 'alpha', 'beta',
    'black-scholes', 'monte.carlo', 'stochastic.calculus', 'ito', 'martingale',
    'bloomberg', 'reuters', 'trading.systems', 'execution', 'market.data'
  ],

  // === REQUIREMENTS ===
  requirements: [
    // Education
    'bachelor', 'master', 'phd', 'doctorate', 'degree', 'diploma',
    'b\\.?s\\.?', 'm\\.?s\\.?', 'b\\.?a\\.?', 'm\\.?a\\.?', 'mba', 'm\\.?eng',
    'computer.science', 'cs', 'electrical.engineering', 'mathematics', 'statistics',
    'equivalent.experience', 'or.equivalent', 'related.field', 'stem',
    'bootcamp', 'certification', 'certified', 'accredited',

    // Experience
    'years?.(?:of.)?experience', '\\d+\\+?.years?', 'experience.required',
    'entry.level', 'junior', 'mid.level', 'senior', 'staff', 'principal', 'lead', 'director',
    'hands-on', 'proven.track.record', 'demonstrated.experience', 'extensive.experience',
    'professional.experience', 'industry.experience', 'relevant.experience',

    // Certifications
    'aws.certified', 'azure.certified', 'gcp.certified', 'cloud.certified',
    'pmp', 'scrum.master', 'csm', 'psm', 'safe.certified', 'agile.certified',
    'cissp', 'cism', 'cisa', 'security\\+', 'ceh', 'oscp',
    'cpa', 'cfa', 'frm', 'series.7', 'series.63',
    'six.sigma', 'lean', 'itil', 'togaf', 'cobit',

    // Clearance & Legal
    'security.clearance', 'clearance', 'top.secret', 'ts/sci', 'secret', 'public.trust',
    'background.check', 'drug.test', 'drug.screen',
    'must.be', 'required', 'must.have', 'mandatory', 'essential',
    'preferred', 'nice.to.have', 'bonus', 'plus', 'desired',
    'minimum', 'at.least', 'qualifications'
  ],

  // === SOFT SKILLS ===
  softSkills: [
    'leadership', 'lead', 'manage', 'mentor', 'coach', 'guide', 'direct',
    'communication', 'written.communication', 'verbal.communication', 'presentation',
    'teamwork', 'collaboration', 'cross-functional', 'cross.team', 'stakeholder',
    'problem.solving', 'problem-solving', 'analytical', 'critical.thinking', 'decision.making',
    'time.management', 'prioritization', 'multitasking', 'deadline', 'fast-paced',
    'project.management', 'planning', 'organizing', 'coordination', 'execution',
    'interpersonal', 'relationship.building', 'networking', 'influence', 'negotiation',
    'adaptability', 'flexibility', 'agility', 'resilience', 'growth.mindset',
    'self-starter', 'self-motivated', 'initiative', 'proactive', 'autonomous', 'independent',
    'attention.to.detail', 'detail-oriented', 'accuracy', 'quality', 'thoroughness',
    'customer.focus', 'customer.service', 'client.facing', 'customer.oriented',
    'creative', 'innovative', 'strategic.thinking', 'big.picture', 'vision'
  ],

  // === BENEFITS ===
  benefits: [
    // Work Arrangement
    'remote', 'remote.work', 'work.from.home', 'wfh', 'telecommute',
    'hybrid', 'flexible', 'flexible.work', 'flexible.hours', 'flex.time',
    'on-site', 'onsite', 'in-office', 'in.person',

    // Compensation
    'salary', 'base.salary', 'compensation', 'pay', '\\$[\\d,]+k?',
    'bonus', 'annual.bonus', 'sign-on.bonus', 'signing.bonus', 'performance.bonus',
    'equity', 'stock.options', 'rsu', 'restricted.stock', 'espp', 'stock.purchase',
    'commission', 'variable.pay', 'incentive', 'profit.sharing',
    'competitive.salary', 'competitive.compensation', 'market.rate',

    // Insurance & Health
    'health.insurance', 'medical.insurance', 'health.coverage', 'medical.coverage',
    'dental', 'dental.insurance', 'vision', 'vision.insurance',
    'life.insurance', 'disability', 'short-term.disability', 'long-term.disability',
    'hsa', 'fsa', 'health.savings', 'flexible.spending',
    'mental.health', 'wellness', 'wellness.program', 'gym', 'fitness',

    // Retirement
    '401k', '401\\(k\\)', 'retirement', 'pension', 'matching', 'employer.match',
    'vesting', 'immediate.vesting', 'retirement.plan',

    // Time Off
    'pto', 'paid.time.off', 'vacation', 'unlimited.pto', 'unlimited.vacation',
    'sick.leave', 'personal.days', 'holidays', 'paid.holidays',
    'parental.leave', 'maternity', 'paternity', 'family.leave', 'fmla',
    'sabbatical', 'bereavement',

    // Perks
    'tuition', 'tuition.reimbursement', 'education', 'learning.budget', 'professional.development',
    'relocation', 'relocation.assistance', 'moving.expenses',
    'meals', 'free.lunch', 'snacks', 'catered', 'food',
    'commuter', 'transit', 'parking', 'transportation',
    'home.office', 'equipment', 'laptop', 'stipend',
    'employee.discount', 'perks', 'benefits.package'
  ],

  // === SPONSORSHIP (for highlighting NO sponsorship) ===
  noSponsorship: [
    'no.sponsorship', 'not.sponsor', 'cannot.sponsor', "can't.sponsor", "won't.sponsor", 'will.not.sponsor',
    'unable.to.sponsor', 'not.able.to.sponsor', 'does.not.sponsor', 'do.not.sponsor', "doesn't.sponsor", "don't.sponsor",
    'not.eligible.for.sponsorship', 'sponsorship.not.available', 'sponsorship.is.not.available',
    'without.sponsorship', 'no.visa.sponsorship', 'not.offer.sponsorship', 'not.offering.sponsorship',
    'must.be.authorized', 'must.be.eligible', 'must.have.authorization', 'must.have.work.authorization',
    'authorized.to.work', 'legally.authorized', 'work.authorization.required',
    'us.citizen', 'u\\.s\\..citizen', 'permanent.resident', 'green.card', 'gc',
    'citizen.or.permanent.resident', 'citizens.and.permanent.residents.only',
    'no.h1b', 'no.h-1b', 'h1b.not', 'h-1b.not', 'not.h1b', 'not.h-1b',
    'no.opt', 'no.cpt', 'no.ead', 'no.work.visa', 'no.employment.visa',
    'only.citizens', 'only.us.citizens', 'only.u\\.s\\..citizens',
    'employment.eligibility', 'e-verify', 'i-9', 'form.i-9',
    'unrestricted.work.authorization', 'unrestricted.authorization',
    'now.and.in.the.future', 'current.and.future', 'present.and.future',
    'independent.of.visa.status', 'regardless.of.visa',
    'itar', 'export.control', 'u\\.s\\..person', 'us.person.status'
  ]
};

// Export for use in content script
if (typeof window !== 'undefined') {
  window.GHOST_KEYWORDS = KEYWORDS;
}
