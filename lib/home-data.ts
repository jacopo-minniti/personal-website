export const quotes = [
    { text: "The limits of my language mean the limits of my world.", author: "Wittgenstein" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
    { text: "To those human beings who are of any concern to me I wish suffering, desolation, sickness, ill-treatment, indignities—I wish that they should not remain unfamiliar with profound self-contempt, the torture of self-mistrust, the wretchedness of the vanquished: I have no pity for them, because I wish them the only thing that can prove today whether one is worth anything or not—that one endures.", author: "Nietzsche" },
    { text: "May you live every day of your life.", author: "Jonathan Swift" }
];

export const galleryImages = [
    { path: "/gallery_viewer/llama.JPG", description: "LLamaaaaaas" },
    { path: "/gallery_viewer/gallery1.jpeg", description: "How can such a damned place like Calabria be so beatiful?" },
    { path: "/gallery_viewer/gallery2.jpeg", description: "Patagonia is Earth+" },
    { path: "/gallery_viewer/gallery4.JPG", description: "Spot the differences..." },
    // Add more images here.
    // Simply place your images in the /public/gallery_viewer folder at the root of the project
    // and reference them here like: "/gallery_viewer/your-image-name.jpg"
];

export const bioData = {
    name: "Jacopo Minniti",
    subtitle: "",
    bioText: "Hello! I’m interested in discovering and formally describing the principles shared by learning systems, from biological to artificial intelligence. My dream is a theory of deep learning that explains these systems at scale and predicts major discoveries we have yet to make.\n\nI’m especially drawn to tractable idealizations: simple models that strip away complex dynamics while preserving the mechanisms that matter. When they make accurate predictions, that is evidence they have captured something essential.\n\nI’m currently pursuing a bachelor’s degree at Minerva University. I work as a research assistant at the University of Toronto under [Tim G. J. Rudner](https://timrudner.com/), where I study uncertainty quantification and diffusion models for language. Previously, I was a Member of Technical Staff at Sakana AI under [Richard Sproat](https://rws.xoba.com/), where I worked on learning theory.\n\nI want to spend my life at the edge of what I understand, always moving it a little further.",
    affiliations: [
        { name: "Sakana AI", url: "https://sakana.ai/", colorClass: "bg-[var(--pastel-purple)]/10 hover:bg-[var(--pastel-purple)]/20 border-[var(--pastel-purple)]/20 text-[var(--pastel-purple)]" },
        { name: "University of Toronto", url: "https://timrudner.com/", colorClass: "bg-[var(--pastel-blue)]/10 hover:bg-[var(--pastel-blue)]/20 border-[var(--pastel-blue)]/20 text-[var(--pastel-blue)]" },
        { name: "XLab (University of Chicago)", url: "https://xrisk.uchicago.edu/", colorClass: "bg-[var(--pastel-red)]/10 hover:bg-[var(--pastel-red)]/20 border-[var(--pastel-red)]/20 text-[var(--pastel-red)]" },
        // { name: "BLP Lab (NTU)", url: "https://sites.google.com/view/ntublplab/home?authuser=0", colorClass: "bg-[var(--pastel-green)]/10 hover:bg-[var(--pastel-green)]/20 border-[var(--pastel-green)]/20 text-[var(--pastel-green)]" },
        // { name: "Minerva University", url: "https://www.minerva.edu", colorClass: "bg-[var(--pastel-orange)]/10 hover:bg-[var(--pastel-orange)]/20 border-[var(--pastel-orange)]/20 text-[var(--pastel-orange)]" }
    ],
    contact: {
        email: "jacopo@uni.minerva.edu",
        display: "jacopo [at] uni [dot] minerva [dot] edu",
        bookingUrl: "https://cal.com/jacopominniti/coffeechat"
    }
};

export const newsItems = [
    {
        date: "2026-12-20",
        title: "Relay paper accepted at ICLR 2027 (Spotlight Recommendation)",
        content: "Our 'Learned Relay Representations for Forward-Thinking Discrete Diffusion Models' paper has been accepted at ICLR 2027 with a spotlight recommendation! See you in San Francisco!"
    },
    {
        date: "2026-08-17",
        title: "Accepted at School of Analytical Connectionism 2026",
        content: "I’m participating in the 2026 School on Analytical Connectionism in Gothenburg, bringing together statistical physics, ML, neuroscience, and cognitive science to study neural networks more theoretically. If you’re around (or simply interested in this kind of approach) reach out!"
    },
    {
        date: "2026-03-02",
        title: "Paper accepted at ICLR 2026 Workshop",
        content: "I'm happy to announce our paper 'Challenges in Inference Time Scaling with Uncertainty Aware Tree Search' has been accepted at multiple ICLR 2026 workshops, including SPOT and Agentic AI in the Wild. We investigate how process uncertainty models (PUMs) interact with process reward models (PRMs) during inference-time search. We introduce Uncertainty-Aware Tree Search (UATS), which dynamically allocates search compute based on predicted uncertainty in reasoning steps."
    },
    {
        date: "2026-01-23",
        title: "Joining Sakana AI as Summer Research Intern",
        content: "I am very happy to announce I will be working with the bright researchers at Sakana for a 4 months-long internship on the topic 'interpreting the geometries of representations caused by gradient descent and how to steer them to improve the generalization of models'."
    }
];

export const researchInterests = {
    codeSnippets: [
        {
            language: "python",
            code: `class LearningDynamics:
    def predict_scaling(self, network, data):
        # Find simple descriptions of learned computations
        computations = extract_computational_units(network)
        return model_emergence_over_training(computations, data)`
        },
        {
            language: "python",
            code: `class FeatureLearning:
    def compose_and_adapt(self, model, new_patterns):
        # Reuse hierarchical structure while learning new features
        features = learn_compositional_rules(model)
        return update_without_forgetting(features, new_patterns)`
        },
        {
            language: "python",
            code: `class LatentReasoning:
    def reason_continuously(self, hidden_state, steps):
        # Track how internal representations evolve
        for _ in range(steps):
            hidden_state = refine_latent_trajectory(hidden_state)
        return decode_answer(hidden_state)`
        },
    ],
    explanation: `'''
<<< RESEARCH PROGRAM >>>

My goal is to build a predictive theory of deep learning that explains why and when frontier capabilities emerge—combining empirical observation with mathematical analysis to derive testable predictions.

1. Describing Learned Computations:
   Different architectures often learn similar computations, yet their weights look completely different. Inspired by statistical physics, I look for simple, architecture-independent ways to describe what models learn and predict when new capabilities emerge during training.

2. Composition & Feature Learning:
   I study what makes neural networks so expressive and data-efficient: how they compose simpler rules to handle complex data, and how having extra capacity lets them learn new features without losing the ability to correct rare mistakes.

3. Latent Reasoning Dynamics:
   I am interested in reasoning as a physical process—understanding how internal representations move and evolve through latent space, and how we can guide those trajectories when intermediate steps are hard to supervise.
'''`,
    stack: {
        command: "ls -a research_fields",
        technologies: ["Statistical Physics", "Neuro-AI", "Mechanistic Interpretability", "Learning Theory"]
    }
};
