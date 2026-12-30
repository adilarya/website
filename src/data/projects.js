// ── Research ──────────────────────────────────────────────────────────
// Fill these in. Each opens a popup. Shape:
//   { slug, title, authors, venue, year, abstract, tags: [], links: { github, arxiv, pdf, doi } }
export const PAPERS = [
  {
    slug: 'video-prompt-inversion',
    title: 'What Prompt Made This Video? Prefix Captioning for Video Prompt Inversion',
    authors: 'Adil Arya',
    venue: 'Course project, Deep Learning for Computer Vision, Columbia',
    year: '2026',
    abstract:
      'Given an AI-generated video, recover the text prompt that made it. A frozen CLIP encoder and a small temporal encoder feed a fine-tuned GPT-2, trained on about 50,000 video–prompt pairs with near-duplicate prompts kept out of the test set. It beats copying the nearest training prompt (0.69 vs 0.64 CLIP text similarity), and scoring drops to 0.53 when videos are shuffled, so it really is reading the video. The temporal encoder and contrastive loss gave no clear gain on the test set.',
    tags: ['PyTorch', 'CLIP', 'GPT-2', 'Computer Vision'],
    links: {
      github: 'https://github.com/adilarya/video-prompt-inversion',
      pdf: 'https://github.com/adilarya/video-prompt-inversion/blob/main/report/Video_Prompt_Inversion.pdf',
    },
  },
  {
    slug: 'basic-pitch',
    title: 'Reimplementing Basic Pitch: Polyphonic Note Transcription',
    authors: 'Adil Arya',
    venue: 'Course project, Neural Networks and Deep Learning, Columbia',
    year: '2026',
    abstract:
      'A from-scratch reimplementation of Spotify’s Basic Pitch (ICASSP 2022), a tiny network that turns recordings of any instrument into notes, trained on guitar, piano and multi-instrument data. It matches or beats the paper’s frame accuracy on all three test sets, but falls short on note accuracy for guitar and piano. Along the way I found that the onset loss described in the paper differs from the released code’s default: used as written, it makes the model fire far too many notes, and the plain loss raises note F-scores by 0.20 to 0.32.',
    tags: ['TensorFlow', 'Keras', 'Audio', 'Music Transcription'],
    links: {
      github: 'https://github.com/adilarya/basic-pitch-from-scratch',
      pdf: 'https://github.com/adilarya/basic-pitch-from-scratch/blob/main/E4040.2026Fall.AAAA.report.aa6110.pdf',
    },
  },
]

// ── Other Projects ───────────────────────────────────────────────────────────
// Shape: { slug, title, year, tags: [], description, links: { github, demo } }
export const PROJECTS = [
  {
    slug: 'ray-tracer',
    title: 'Ray Tracer',
    year: '2026',
    tags: ['C++', 'Graphics', 'Rendering'],
    description:
      'A ray tracer written from scratch — ray–object intersection, Phong shading, reflections, and physically-based lighting, all from first principles.',
    links: { github: 'https://github.com/adilarya/raytracer' },
  },
  {
    slug: 'mapreduce',
    title: 'MapReduce',
    year: '2026',
    tags: ['C', 'Distributed Systems', 'Parallelism'],
    description:
      'A MapReduce engine built from scratch in C: work is split across parallel mapper and reducer processes, with mappers turning log files into intermediate results and reducers aggregating IP-address counts by range — all backed by a custom hash table for fast counting.',
    links: { github: 'https://github.com/Eshwar-R-97/mapreduce' },
  },
  {
    slug: 'nn-from-scratch',
    title: 'Handwritten Digit Classification — Neural Networks From Scratch',
    year: '2025',
    tags: ['Python', 'NumPy', 'Deep Learning'],
    description:
      'Four neural-network architectures implemented entirely from scratch in NumPy to classify MNIST digits — a linear and softmax perceptron, a multi-layer perceptron, and a CNN. Every forward/backward pass, backpropagation step, and mini-batch SGD update is written by hand, with no ML frameworks.',
    links: { github: 'https://github.com/adilarya/mnist-numpy-neural-networks' },
  },
  {
    slug: 'scene-recognition',
    title: 'Scene Recognition',
    year: '2025',
    tags: ['Python', 'Computer Vision', 'SIFT', 'SVM'],
    description:
      'A classical computer-vision pipeline that sorts images into 15 scene categories three different ways: tiny-image with k-nearest neighbors, bag-of-words over dense SIFT with k-NN, and bag-of-words with a linear SVM — including visual-vocabulary construction via K-means and confusion-matrix evaluation.',
    links: { github: 'https://github.com/adilarya/scene-recognition' },
  },
  {
    slug: 'image-registration',
    title: 'Affine Image Registration and Tracking with SIFT & RANSAC',
    year: '2025',
    tags: ['Python', 'Computer Vision', 'RANSAC'],
    description:
      'An end-to-end image-registration pipeline that tracks a template across video frames using SIFT feature matching, RANSAC for robust geometric estimation, image warping, and inverse-compositional alignment for iterative refinement.',
    links: { github: 'https://github.com/adilarya/multiframe-tracking' },
  },
  {
    slug: 'hog-face-detection',
    title: 'Histogram of Oriented Gradients (HOG) & Face Detection',
    year: '2025',
    tags: ['Python', 'Computer Vision', 'HOG'],
    description:
      'A full Histogram of Oriented Gradients (HOG) descriptor pipeline paired with a template-based face detector — Sobel differential filtering to build the HOG features, normalized cross-correlation to match template against target, and non-maximum suppression to prune overlapping detections.',
    links: { github: 'https://github.com/adilarya/face-detection' },
  },
]
