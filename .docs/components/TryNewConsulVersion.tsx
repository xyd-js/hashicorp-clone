import React from "react"

import { useActiveLogoTrailingItem } from "@xyd-js/framework/react"

/**
 * A custom sidebar-item component (referenced from docs.json as
 * `{ fixed: true, component: { import: "./components/TryNewConsulVersion",
 * props: { version: "1.21" } } }`). Default export, uses an xyd framework hook,
 * and receives the config `props` (here, `version`). The bare-string form
 * `component: "./components/TryNewConsulVersion"` (no props) is also supported.
 */
export default function TryNewConsulVersion(props: { version?: string }) {
    // demonstrates using a framework hook inside a custom sidebar component
    const product = useActiveLogoTrailingItem()
    const version = props.version || "1.21"

    return (
        <a
            href="/consul/docs/install"
            style={{
                display: "block",
                marginBottom: 2,
                padding: "10px 12px",
                borderRadius: 8,
                textDecoration: "none",
                border: "1px solid var(--color-primary)",
                background: "color-mix(in srgb, var(--color-primary) 8%, transparent)",
                color: "var(--color-text)",
            }}
        >
            <strong style={{ display: "block", fontSize: 13, color: "var(--color-primary)" }}>
                {product?.title || "Consul"} {version} is out
            </strong>
            <span style={{ fontSize: 12, color: "var(--text-secondary, #3b3d45)" }}>
                See what's new →
            </span>
        </a>
    )
}
