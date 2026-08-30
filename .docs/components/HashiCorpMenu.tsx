import React from "react"

/**
 * A custom `logoTrailing` segment PANEL component (referenced from docs.json as
 * `{ appearance: "logoTrailing", component: { import: "./components/HashiCorpMenu" } }`).
 * It renders a rich multi-column product mega-menu (HashiCorp Developer style)
 * inside the switcher dropdown instead of the default product list. Default
 * export; may use `@xyd-js/framework/react` hooks; receives `activeItem`,
 * `segment`, and `items` from the framework (unused here — the menu is static).
 */

// The Flight product icons — brand-colored rounded squares (16×16 viewBox).
function Sq({ children }: { children: React.ReactNode }) {
    return (
        <svg width={28} height={28} viewBox="0 0 16 16" aria-hidden="true" style={{ display: "block", flex: "0 0 auto" }}>
            {children}
        </svg>
    )
}

const ICONS: Record<string, React.ReactNode> = {
    terraform: <Sq><path fill="#7b42bc" fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm1.625 6.157V3l2.718 1.579v3.156zm3.016-1.395L9.359 6.34v3.157L6.641 7.92zm3.016 4.735V6.34l2.718-1.578V7.92zm-3.016 1.924L9.359 13V9.843L6.64 8.265z" clipRule="evenodd" /></Sq>,
    packer: <Sq><path fill="#02a8ef" fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm7.828 5.03L6.227 3v1.408l2.45 1.384v4.228l1.152.647c.713.403 1.296.166 1.296-.535V7.029c0-.697-.586-1.596-1.297-2m-4.953-.808 3.313 1.873V13l-3.313-1.873z" clipRule="evenodd" /></Sq>,
    nomad: <Sq><g fill="#06d092"><path d="m8.784 9.165 1.165-.667.004-3.328-1.394.827v1.626l-1.457-.76-1.05.636v3.331L7.376 10V8.405z" /><path fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm1.625 5.5L8 3l4.375 2.5v5L8 13l-4.375-2.5z" clipRule="evenodd" /></g></Sq>,
    waypoint: <Sq><path fill="#14c6cb" fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm4.334 6.32H5.5l2.083 3.61-.833 1.445L3 4.875h4.167L9.25 8.486l.416-.722L8 4.875h1.666l1.668 2.89-2.084 3.61zM13 4.875l-1.249 2.164-1.248-2.164z" clipRule="evenodd" /></Sq>,
    vagrant: <Sq><path fill="#1868f2" fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm4.542 3.974H3.625V6.1l2.917 5.926h2.916L6.542 6.1zm2.916 0V6.1l-1.21 2.457 1.459 2.962 2.668-5.42V3.975z" clipRule="evenodd" /></Sq>,
    vault: <Sq><g fill="#ffcf25"><path d="M6.414 6.85h.793v-.794h-.793zM6.414 5.659h.793v-.793h-.793zM7.604 8.04h.793v-.794h-.793zM7.604 6.85h.793v-.794h-.793zM7.604 5.659h.793v-.793h-.793zM8.787 6.85h.794v-.794h-.794zM8.787 4.866v.793h.794v-.793z" /><path fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm5.982 12.697L3 3h10z" clipRule="evenodd" /></g></Sq>,
    boundary: <Sq><path fill="#f24c53" fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm4.007 12.375v-.678h1.405v-.42h-.681v-.682h3.218L8.454 8l1.495-2.596H6.65v3.6H4.875V3.625h6.11l1.019 1.77L10.504 8l1.53 2.658-.99 1.717zm.273-1.78h-.681v.683h.68zm-.724 1.097h-.681v.682h.68z" clipRule="evenodd" /></Sq>,
    consul: <Sq><path fill="#e03875" fillRule="evenodd" d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.004 12.375a4.374 4.374 0 1 1 2.96-7.594L9.924 5.868a2.875 2.875 0 1 0 0 4.267l1.038 1.086a4.36 4.36 0 0 1-2.96 1.154m3.52-2.188a.359.359 0 1 1 0-.718.359.359 0 0 1 0 .718M7.976 8.948a.948.948 0 1 1-.008-1.896.948.948 0 0 1 .008 1.896m3.96.017a.359.359 0 1 1 0-.718.359.359 0 0 1 0 .718m-1.067-.045a.358.358 0 1 1 0-.717.358.358 0 0 1 0 .717m1.066-1.164a.359.359 0 1 1 0-.717.359.359 0 0 1 0 .717m-1.066.041a.359.359 0 1 1 0-.717.359.359 0 0 1 0 .717m.676-1.247a.359.359 0 1 1-.002-.717.359.359 0 0 1 .002.717" clipRule="evenodd" /></Sq>,
}

const HCP_LOGO = (
    <svg width={20} height={20} viewBox="0 0 16 16" aria-hidden="true" fill="currentColor" style={{ display: "block" }}>
        <path d="M6.835.6 1 3.96v8.074l2.192 1.264V5.224l3.643-2.1z" />
        <path d="M9.165.6v6.43h-2.33v-2.4L4.642 5.894v8.237l2.193 1.266v-6.41h2.33v2.383l2.192-1.264V1.864z" />
        <path d="M15 12.04 9.165 15.4v-2.525l3.642-2.1V2.703L15 3.966z" />
    </svg>
)

type Product = { key: string; name: string; sub?: string; desc: string; href: string }

// Products link into THIS docs site. The four with real content go to their
// intro; the rest point at the overview (this demo only ships four products).
const INFRA: Product[] = [
    { key: "terraform", name: "Terraform", desc: "Manage infrastructure as code", href: "/terraform/intro/index" },
    { key: "packer", name: "Packer", desc: "Build machine images", href: "/overview" },
    { key: "nomad", name: "Nomad", desc: "Orchestrate workloads", href: "/nomad/docs/what-is-nomad" },
    { key: "waypoint", name: "Waypoint", desc: "Standardize application patterns", href: "/overview" },
    { key: "vagrant", name: "Vagrant", desc: "Build developer environments", href: "/overview" },
]

const SECURITY: Product[] = [
    { key: "vault", name: "Vault", desc: "Centrally manage secrets", href: "/vault/docs/about-vault/what-is-vault" },
    { key: "boundary", name: "Boundary", desc: "Secure remote access", href: "/overview" },
    { key: "vault", name: "Vault", sub: "Radar", desc: "Scan for embedded secrets", href: "/overview" },
    { key: "consul", name: "Consul", desc: "Secure network services", href: "/consul/docs/intro" },
]

function ProductGrid({ products }: { products: Product[] }) {
    return (
        <div className="hcm-grid">
            {products.map((p, i) => (
                <a className="hcm-product" href={p.href} key={p.name + p.sub + i}>
                    <span className="hcm-product-icon">{ICONS[p.key]}</span>
                    <span className="hcm-product-text">
                        <span className="hcm-product-title">
                            {p.name}{p.sub ? <span className="hcm-product-sub"> {p.sub}</span> : null}
                        </span>
                        <span className="hcm-product-desc">{p.desc}</span>
                    </span>
                </a>
            ))}
        </div>
    )
}

export default function HashiCorpMenu() {
    return (
        <div part="hashicorp-menu" className="hcm-root">
            <style>{CSS}</style>

            <a className="hcm-promo" href="/overview">
                <span className="hcm-promo-icon">{HCP_LOGO}</span>
                <span className="hcm-promo-text">
                    <span className="hcm-promo-title">HashiCorp Cloud Platform</span>
                    <span className="hcm-promo-desc">Get started in minutes with our cloud products</span>
                </span>
                <span className="hcm-promo-cta">Learn more →</span>
            </a>

            <div className="hcm-category">
                <div className="hcm-category-title">Infrastructure Lifecycle Management</div>
                <ProductGrid products={INFRA} />
            </div>

            <hr className="hcm-divider" />

            <div className="hcm-category">
                <div className="hcm-category-title">Security Lifecycle Management</div>
                <ProductGrid products={SECURITY} />
            </div>
        </div>
    )
}

const CSS = `
.hcm-root {
    width: 660px;
    max-width: min(660px, calc(100vw - 32px));
    padding: 16px;
    box-sizing: border-box;
    color: var(--color-text, #0c0c0e);
}
.hcm-promo {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px;
    margin-bottom: 8px;
    border-radius: 10px;
    background: var(--terrarium-active-bg, #f5f5f5);
    text-decoration: none;
    color: inherit;
}
.hcm-promo-icon { display: flex; color: var(--color-text, #0c0c0e); }
.hcm-promo-text { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.hcm-promo-title { font-weight: 700; font-size: 15px; color: var(--color-text, #0c0c0e); }
.hcm-promo-desc { font-size: 13px; color: var(--text-secondary, #656a76); }
.hcm-promo-cta { font-weight: 600; font-size: 14px; white-space: nowrap; color: var(--color-text, #0c0c0e); }
.hcm-category { padding: 8px 4px 0; }
.hcm-category-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--color-text, #0c0c0e);
    padding: 8px 8px 4px;
}
.hcm-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 12px;
}
.hcm-product {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 10px 8px;
    border-radius: 8px;
    text-decoration: none;
    color: inherit;
    transition: background-color .12s ease;
}
.hcm-product:hover { background: var(--terrarium-active-bg, #f5f5f5); }
.hcm-product-icon { display: flex; margin-top: 1px; }
.hcm-product-text { display: flex; flex-direction: column; min-width: 0; }
.hcm-product-title { font-weight: 600; font-size: 14px; color: var(--color-text, #0c0c0e); }
.hcm-product-sub { font-weight: 400; }
.hcm-product-desc { font-size: 13px; color: var(--text-secondary, #656a76); }
.hcm-divider {
    border: none;
    border-top: 1px solid var(--terrarium-border, #656a7626);
    margin: 12px 8px;
}
@media (max-width: 620px) {
    .hcm-grid { grid-template-columns: 1fr; }
}
`
