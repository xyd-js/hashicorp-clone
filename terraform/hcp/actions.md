---
title: Manage Terraform actions
description: Use the Actions page to view and invoke actions and monitor action invocation history.
---

# Manage Terraform actions

This topic describes how to find, view, invoke, and track Terraform actions, including their invocation history, in HCP Terraform. Use the **Actions** page to help you find potential issues related to adhoc operations performed by an invoked action.

## Introduction

Actions are preset operations built into providers that you can invoke with Terraform. Actions can trigger automations outside of Terraform, such as running Ansible playbooks and Lambda jobs. Actions do not affect resource state. Refer to [Invoke an action](/terraform/language/block/data) in the configuration language documentation for more information. HCP Terraform includes a dedicated **Actions** page for viewing and invoking actions declared in your workspace configuration. The **Actions** page helps users gain insight about any ad hoc operations that have been performed.

## Requirements

- Terraform version 1.14 or newer. Refer to [Terraform version settings](/terraform/cli/auth) for more information.
- You must be on an IBM HCP Terraform standard plan to access the **Actions** page. Refer to the pricing page for more information.

## Browse actions

Navigate to your workspace and click **Actions** in the sidebar. Use the search bar and filters to find specific actions. You can also view actions in the **Runs** tab. Refer to [Action runs](/terraform/cli/auth) for more information.

Use the search and filtering mechanisms to determine which actions were most recently invoked and how.

### Search and filter invocations

The search bar returns actions with matching values in the **Name** column. You can also open the **Filters** menu and choose filters for narrowing down your search. You can apply the following types of filters:

- **Providers**. Choose one or more providers to filter actions according to their parent provider.
- **Last invocation method**. Choose one or more invocation methods. A direct invocation is when a team member uses the `-invoke` flag in a [`terraform apply`](/terraform/cli/index) or invokes the action from the UI. A lifecycle invocation is when the [`action_trigger`](/terraform/language/block/data) lifecycle argument triggers the action during a `terraform apply` operation.
- **Last invoked**. Choose a time range to filter by.

Click on an action to [view its invocation history](#view-invocation-history). You can also open the ellipses menu to [invoke an action](#invoke-an-action).

## View invocation history

Navigate to your workspace and click **Actions** in the sidebar. Click on an action in the **Name** column to view its details and invocation history by run ID.

The **Summary** tile presents the following information from the registry:

- A description of the action
- The provider used to define the action
- A link to the action documentation

The **Summary** tile also shows how many times the action has been invoked in the workspace.

### Search and filter action invocations

You can sort the invocation history by last invocation. Use the search bar to find a specific run ID or choose filters from the **Filters** menu to narrow down search results. You can apply the following types of filters:

- **Action status**. Choose one or more statuses. Because an action may execute successfully even if the run fails, the action status may not match the state of the associated run. HCP Terraform tracks the action status for each invocation, which may execute multiple times per run or across runs. As a result, HCP Terraform reports the status as **Run in progress** when one instance is still in progress or **Not successful** when one instance ran unsuccessfully.
- **Invocation method**. A direct invocation is when a team member uses the `-invoke` flag in a [`terraform apply`](/terraform/cli/index) or invokes the action from the UI. A lifecycle invocation is when the [`action_trigger`](/terraform/language/block/data) lifecycle argument triggers the action during a `terraform apply` operation.
- **Source**. Choose one or more interfaces used to invoke the action.
- **Invoked by**. Only team members who have invoked the action appear in this filter.
- **Invoked**. Choose a time range.

Either click on a run ID or choose **Go to associated run** from the ellipses menu to view the run on the [Run page](/terraform/cli/auth).

Choose **View action status details** from the ellipses menu to open a tray that shows action status details. For actions invoked directly, the tray shows status for each instance of the action invoked during the run. For actions invoked as part of a resource lifecycle, the tray includes information about each resource where the action was invoked and the lifecycle rule that triggered the invocation.

## Invoke an action

You can either invoke an action directly from the **Actions** page or from the invocation history page for an action. Invoking an action starts a new run. Refer to [Manage and view runs](/terraform/cli/auth) for more information.

Complete the following steps to invoke an action from the **Actions** page:

1. Navigate to your workspace and click the **Actions** tab.
1. Choose **Invoke action** from the ellipses menu.
1. When prompted, choose a run type for invoking the action. Refer to [Run modes and options](/terraform/cli/auth) for more information about run types.
1. If the `action` block provisions multiple instances, you can enable the **Invoke a specific instance key** option and enter the count index or `for_each` instance key for the action instance you want to invoke. You can't invoke an action called from a `module` block when the module is configured with multiple instances. Refer to [Multiple action instances](#multiple-action-instances) for more information.
1. Click **Invoke**. If you chose the **Preview with plan-only run** option, then HCP Terraform models the outcome in a Terraform plan but does not perform the operation.

Complete the following steps to invoke an action from the invocation history page:

1. Navigate to your workspace and click the **Actions** tab.
1. Click on an action in the **Name** column.
1. Click **Invoke**.
1. When prompted, choose the run type for invoking the action. Refer to [Run modes and options](/terraform/cli/auth) for more information about run types.
1. Click **Invoke**. If you chose the **Preview with plan-only run** option, then HCP Terraform models the outcome in a Terraform plan but does not perform the operation.

### Multiple action instances

You can invoke a specific instance of an action from the **Actions** page. To provision multiple instances, you can configure the `action` block with a `count` or `for_each` [meta-argument](/terraform/language/block/data). Refer to the [`action` block reference](/terraform/language/block/data) for more information.

When the `action` configuration uses `count`, enter the count index for the action instance you want to invoke. When the `action` configuration uses `for_each`, enter the `for_each` instance key for the action instance you want to invoke. Refer to your configuration to retrieve the instance index or key.

You can't invoke a specific instance from the **Actions** page, however, when all of the following conditions are true:

- the action is defined in a child module
- the child module is called from a `module` block in the root module
- the `module` block in the root module contains a `count` or `for_each` argument

The actions won't appear in the run history. Instead, you must invoke them directly from the CLI or API.

You can't invoke actions that are nested more than 20 module calls deep from the **Actions** page. Instead, you must invoke them directly from the CLI or API.
