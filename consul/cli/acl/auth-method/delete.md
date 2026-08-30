---
title: "Commands: ACL Auth Method Delete"
description: The `consul acl auth-method delete` command deletes an individually specified auth method.
---

# Consul ACL Auth Method Delete

Command: `consul acl auth-method delete`

Corresponding HTTP API Endpoint: [\[DELETE\] /v1/acl/auth-method/:name](/consul/api-docs/acl/auth-methods#delete-an-auth-method)

The `acl auth-method delete` command deletes an auth method.

The table below shows this command's [required ACLs](/consul/api/acl). Configuration of
[blocking queries](/consul/api/acl) and [agent caching](/consul/api/acl)
are not supported from commands, but may be from the corresponding HTTP endpoint.

| ACL Required |
| ------------ |
| `acl:write`  |

## Usage

Usage: `consul acl auth-method delete [options]`

#### Command Options

- `-name=<string>` - The Name of the auth method to delete.

#### Enterprise Options

#### API Options

## Examples

Delete an auth method:

```shell-session
$ consul acl auth-method delete -name minikube
Auth-method "minikube" deleted successfully
```
