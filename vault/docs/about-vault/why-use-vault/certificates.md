---
title: Manage certificates
description: Integrate with certificate authorities to manage certificate life cycles and authenticate clients.
---

# Manage certificates

Generate dynamic X.509 certificates without the manual process of generating a
private key and CSR, submitting to a CA, and waiting the signing process to
complete. Built-in authentication and authorization mechanisms in Vault provide
verification functionality and support unique, ephemeral certificate with short
CRLs.

#### Guides

- [PKI intermediate CA quickstart](/vault/docs/about-vault/how-vault-works)
- [KMIP secrets engine overview](/vault/docs/about-vault/how-vault-works)
- [PKI Certificate Management Protocol v2 (CMPv2)](/vault/docs/about-vault/how-vault-works)
- [Authenticate with TLS certificates](/vault/docs/about-vault/how-vault-works)
- [Troubleshoot PKI secrets engine and ACME](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Manage certificates with ACME clients and the PKI secrets engine](/vault/api/libraries)
- [Use PKI with external policy services](/vault/api/libraries)
- [PKI Unified CRL and OCSP with cross cluster revocation](/vault/api/libraries)

#### References

- [PKI plugin API](/vault/api/libraries)
- [`vault pki` CLI commands](/vault/docs/about-vault/how-vault-works)
