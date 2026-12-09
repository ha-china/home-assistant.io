---
description: 在 Home Assistant 中使用 Google Tasks 的说明。
ha_release: 2023.11
ha_domain: google_tasks
related:
  - docs: /integrations/todo
    title: 待办事项列表集成文档
  - docs: /integrations/#to-do-list
    title: 待办事项列表集成列表
  - docs: /dashboards/todo-list/
    title: 待办事项列表卡片
  - url: https://support.google.com/tasks/answer/7675772
    title: Google Tasks
  - url: https://console.cloud.google.com/apis/library/tasks.googleapis.com
    title: Google Cloud 控制台
api: Google Tasks API
api_link: https://console.cloud.google.com/apis/library/tasks.googleapis.com
---

**Google Tasks** {% term integration %} 允许你将 [Google Tasks](https://support.google.com/tasks/answer/7675772) 连接到 Home Assistant。该集成会为每个任务列表添加一个[待办事项列表实体](/home-assistant/integrations/todo)（to-do list entity），让你可以从**待办事项列表**仪表盘创建、更新或删除列表中的项目。

你可以在自动化中使用待办事项列表，例如当 Home Assistant 检测到设备电池电量低时添加一个新任务。结合 Home Assistant 语音助手使用时，你可以通过说类似 *Add clean out garage to personal task list* 的话来管理你的 Google Tasks。

## 前提条件

你需要配置开发者凭据，以允许 Home Assistant 访问你的 Google 账户。这些凭据与 [Nest](/home-assistant/integrations/nest)、[Google Mail](/home-assistant/integrations/google_mail) 以及大多数其他 Google 集成所使用的凭据相同。它们与之前为 [Google 日历](/home-assistant/integrations/google)推荐的 *Device Auth* 凭据不同。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

{% include integrations/google_oauth.md %}

## 支持的功能

### 实体

Google Tasks 集成提供以下实体。

#### 待办事项列表

该集成会为每个任务列表创建一个[待办事项列表实体](/home-assistant/integrations/todo)。例如，一个名为 *My Tasks* 的 Google Tasks 列表将拥有一个名为 *My Tasks* 的 Home Assistant 待办事项列表实体。

Google Tasks 集成可以创建、更新或删除待办事项列表中的项目。待办事项列表实体支持创建、更新和删除待办事项列表中的项目。待办事项列表项目支持以下字段：

- **项目**：该字段对应 Google Task 的 *Title* 字段。
- **截止日期**：Google Tasks 的日期。Google Tasks API 不支持 Google Tasks 中的时间字段。
- **描述**：Google Tasks 的 *Details* 字段。
- **状态**：Google Tasks 的 *Completed* 复选框对应待办事项列表状态，未勾选时为 `needs_action`，勾选时为 `completed`。


## 动作

Google Tasks 集成提供待办事项列表实体支持的所有动作，包括检索、创建、更新和删除待办事项列表项目的动作，以及上述字段。详情请参阅[待办事项列表：动作](/home-assistant/integrations/todo#actions)文档。

## 示例

### 低电量电池维护

你可以使用 Google Tasks 帮助你自动化电池维护。为此，你可以使用此蓝图，向电量低的设备发送通知。该通知包含一个按钮，可以将项目添加到你的 Google Tasks 待办事项列表中。

[低电量电池通知与动作](https://community.home-assistant.io/t/653754)


## 数据更新

Google Tasks 集成初始时会获取一次任务列表，并为每个任务列表创建一个待办事项列表。每个待办事项列表的数据通过每 30 分钟{% term polling %}一次来刷新。

在 Home Assistant 中对待办事项列表的更新使用 Google Tasks API，更改会立即反映在 Google Tasks 中。这也会刷新待办事项列表的内容，再次{% term polling %}以获取任何新的更改。

## 已知限制

存在一些已知的 Google Tasks API 限制会影响此集成：

- 仅支持{% term polling %}。Google Tasks 中的更新不会立即反映在 Home Assistant 中。
- 仅支持查看或设置任务截止日期。不支持任务截止*时间*。

## 故障排除

### 无法设置集成

#### 症状：“The OAuth client was not found.”

在尝试配置集成时，Google OAuth 流程显示消息 *The OAuth client was not found* 和 *Error 401: invalid_client*。

##### 描述

这意味着 Home Assistant 中的应用程序凭据与 Google Cloud 控制台中的 OAuth 凭据不匹配。

##### 解决方法

要解决此问题：

1. 按照[应用程序凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)中的说明删除任何现有的凭据。  
1. 按照上面[前提条件](#prerequisites)中的步骤操作。
1. 按照上面[配置](#configuration)中的步骤操作。

#### 症状："Unable to access the Google API: Tasks API has not been used in project before or it is disabled"

Home Assistant 配置集成失败，错误为 *Unable to access the Google API: Google Tasks API has not been used in project before or it is disabled*。

##### 描述

这意味着 Home Assistant 无法使用 Google Tasks API，因为它未在 Google Cloud 控制台中启用。

##### 解决方法

按照上面[前提条件](#prerequisites)中的步骤启用 Google Tasks API。


## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

如果没有其他集成使用你在[前提条件](#prerequisites)中在 Google Cloud 控制台创建的凭据，你也可以在那里删除它们。
