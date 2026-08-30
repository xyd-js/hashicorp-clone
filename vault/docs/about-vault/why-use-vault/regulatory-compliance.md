---
title: Support regulatory compliance
description: Configure Vault as part of an HSM solution, FIPS compliant architecture, or PKCS11 authentication workflow.
---

# Support regulatory compliance

Vault Enterprise supports HSM for devices with PKCS#11 version 2.20+ interfaces
with integration libraries for Linux/amd64 platforms. Compliance support
includes:

- HSM-wrapped root keys
- automatic unsealing with the HSM-wrapped root key
- entropy augmentation from external cryptographic modules
- FIPS 140-2 compliant cryptography built into the Vault binary
- FIPS seal wrapping for critical Security parameters

#### Key concepts + Overviews

- [How HSM support changes Vault behavioral](/vault/docs/about-vault/how-vault-works)
- [HSM security details](/vault/docs/about-vault/how-vault-works)
- [FIPS compliance in Vault](/vault/docs/about-vault/how-vault-works)
- [Built-in FIPS 140-2 support](/vault/docs/about-vault/how-vault-works)

#### Guides

- [Configure auto-unseal and seal wrapping for HSM PKCS11](/vault/docs/configuration)
- [Seal wrap for FIPS compliance](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Generate certificates with HSM or KMS managed keys](/vault/api/libraries)

#### References

- [Verified HSM partners](/vault/docs/partners/hsm)
