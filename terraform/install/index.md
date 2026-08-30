---
title: Install Terraform
description: Install Terraform on macOS, Linux, or Windows using a package manager or a pre-built binary.
---

# Install Terraform

Terraform ships as a single pre-built binary. Install it with your platform's
package manager, or download the binary and add it to your `PATH`.

## Homebrew on macOS

Install the HashiCorp tap and Terraform:

```shell-session
$ brew tap hashicorp/tap
$ brew install hashicorp/tap/terraform
```

To update to the latest version:

```shell-session
$ brew update
$ brew upgrade hashicorp/tap/terraform
```

## Ubuntu / Debian

Add the HashiCorp package repository and install:

```shell-session
$ wget -O - https://apt.releases.hashicorp.com/gpg | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
$ echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list
$ sudo apt update && sudo apt install terraform
```

## CentOS / RHEL

```shell-session
$ sudo yum install -y yum-utils
$ sudo yum-config-manager --add-repo https://rpm.releases.hashicorp.com/RHEL/hashicorp.repo
$ sudo yum -y install terraform
```

## Verify the installation

Verify that Terraform is available on your `PATH`:

```shell-session
$ terraform -help
Usage: terraform [global options] <subcommand> [args]
```

## Next steps

- [What is Terraform?](/terraform/intro/index)
- [The core Terraform workflow](/terraform/intro/core-workflow)
- [Terraform CLI documentation](/terraform/cli/index)
