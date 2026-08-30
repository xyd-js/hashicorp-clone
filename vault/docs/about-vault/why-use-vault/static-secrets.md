---
title: Manage static secrets
description: Store and rotate arbitrary secrets in Vault with the Key/Value and Cubbyhole plugins
---

# Manage static secrets

Use the key/value (`kv`) secrets engine to store and version arbitrary static
secrets in Vault physical storage. Or use the `cubbyhole` secrets engine to tie
an arbitrary secret to an authentication token and store it within the
configured physical storage for Vault.

#### Key concepts + Overviews

- [Cubbyhole plugin overview](/vault/docs/about-vault/how-vault-works)
- [Key/Value (`kv`) plugin overviews](/vault/docs/about-vault/how-vault-works)

#### Guides

- [Set up the key/value v2 plugin](/vault/docs/about-vault/how-vault-works)
- [`kv` v2 cookbook](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Understand static and dynamic secrets](/vault/api/libraries)
- [Store versioned key/value secrets](/vault/api/libraries)

#### References

- [Key/Value v2 plugin API ](/vault/api/libraries)
- [`vault kv` CLI commands](/vault/docs/about-vault/how-vault-works)
- [Cubbyhole plugin API](/vault/api/libraries)
