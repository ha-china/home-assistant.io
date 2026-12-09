---
title: "评估"
action: ai_task.evaluate
domain: ai_task
description: "使用 AI 评估关于所提供文本、结构化数据或附件的问题。"
related_actions:
  - ai_task.generate_data
---

**评估**（Evaluate）动作使用 AI 来回答关于您所提供信息的问题。例如，您可以判断包裹是否已送达、对包裹放置的位置进行分类，或评估其需要关注的紧急程度。每个问题都会返回一个概率、一个选项或一个分数，供您在自动化或脚本的后续步骤中使用。

任务中的所有问题都使用相同的输入：**状态**（State）中的文本或结构化数据、**附件**（Attachments）中的文件，或两者兼有。所选的 AI 任务实体必须支持评估。

## 从用户界面使用此动作

要从自动化或脚本中评估信息：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Evaluate**。
6. 输入 **Task name** 并选择一个支持评估的 **Entity ID**。如果您已设置了首选评估实体，可以将实体留空。
7. 在 **State**、**Attachments** 或两者中提供要评估的信息。
8. 输入要询问的 **Questions**。**State** 和 **Questions** 使用 YAML 编辑器。关于问题格式，请参阅[问题类型](#question-types)。
9. 在 **Response variable** 中，输入一个名称来存储答案，例如 `evaluation`。
10. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Task name:
  description: 用于标识任务的名称，例如“检查包裹”。
  required: true
Entity ID:
  description: 用于运行评估的 AI 任务实体。留空时将使用首选评估实体。
  required: false
State:
  description: 要评估的信息，以 YAML 形式输入。可以是文本或结构化数据。未提供附件时为必填。
  required: false
Questions:
  description: 针对所提供信息要询问的命名问题，以 YAML 形式输入。每个问题都有一个类型和指令。选择和评分问题还需要标准。
  required: true
Attachments:
  description: 要评估的文件，例如摄像头快照。支持的文件类型取决于所选实体。未提供状态时为必填。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ai_task.evaluate`。以下是一个用于自动化或脚本编辑器的单个动作。它使用首选评估实体，并将答案存储在 `evaluation` 中：

{% example %}
action: |
  action: ai_task.evaluate
  data:
    task_name: "Check delivery"
    state: "Your package was left at the front door."
    questions:
      delivered:
        type: noul
        instructions: "Has the package arrived?"
      location:
        type: choice
        instructions: "Where was the package left?"
        criteria:
          door: "At the front door"
          other: "Somewhere else"
      attention:
        type: score
        instructions: "How urgently does this delivery need attention?"
        criteria:
          - "No action needed"
          - "Action needed soon"
          - "Immediate action needed"
  response_variable: evaluation
{% endexample %}

此动作不支持目标（target）。要显式选择实体，请在 `data` 下添加 `entity_id`。

### YAML 中的选项

{% options_yaml %}
task_name:
  description: 用于标识任务的名称。
  required: true
  type: string
entity_id:
  description: 用于运行评估的 AI 任务实体。如果省略，将使用首选评估实体。
  required: false
  type: string
state:
  description: >
    要评估的信息。接受文本或与 JSON 兼容的数据，例如映射、列表、
    数字或布尔值。未提供附件时为必填。
  required: false
  type: any
questions:
  description: >
    一个非空的映射，将问题 ID 映射到问题定义。每个定义包含
    `type` 和 `instructions`，选择和评分问题还包含 `criteria`。
    参见[问题类型](#question-types)。
  required: true
  type: map
attachments:
  description: >
    要评估的文件列表。每个附件是[媒体选择器](/home-assistant/docs/blueprint/selectors/#media-selector)的
    输出。未提供状态时为必填。
  required: false
  type: list
{% endoptions_yaml %}

## 问题类型

`questions` 中的每个条目都有一个您自选的 ID（例如 `delivered`），以及一个包含 `type` 和非空 `instructions` 的定义。您可以使用该 ID 在响应中查找答案。您可以在同一任务中混合使用不同的问题类型。

### 是概率问题（`noul`）

使用 `type: noul` 来提出是非问题。答案的 `noul` 字段是估计为“是”的概率，取值范围为 `0` 到 `1`。例如，`0.97` 表示估计有 97% 的概率为“是”。它是一个数字，而不是布尔值。此问题类型不接受 `criteria`。

### 选择问题（`choice`）

使用 `type: choice` 在命名的备选项之间进行选择。将 `criteria` 设置为一个映射，包含至少两个选项名称及其描述。答案的 `choice` 字段包含所选的选项名称，`probabilities` 将每个选项名称映射到其概率。

### 评分问题（`score`）

使用 `type: score` 来评估有序的等级。将 `criteria` 设置为一个包含至少两个描述的列表，按从最低等级到最高等级排序。第一个等级的索引为 `0`，下一个为 `1`，依此类推。

答案的 `score` 是期望的等级索引，可以是小数。有三个等级时，其范围为 `0` 到 `2`。`probabilities` 列表的顺序与 `criteria` 相同。

## 响应数据

响应包含一个以您的问题 ID 为键的 `answers` 映射。每个答案都包含其 `type` 以及上述字段。概率的取值范围为 `0` 到 `1`。

对于上面的包裹投递动作，响应可能如下所示：

```yaml
answers:
  delivered:
    type: noul
    noul: 0.97
  location:
    type: choice
    choice: "door"
    probabilities:
      door: 0.9
      other: 0.1
  attention:
    type: score
    score: 0.15
    probabilities:
      - 0.9
      - 0.05
      - 0.05
```

使用 `response_variable: evaluation` 时，可以在后续模板中以 `evaluation.answers.delivered.noul`、`evaluation.answers.location.choice` 和 `evaluation.answers.attention.score` 读取这些值。例如，将 `evaluation.answers.delivered.noul` 与 `0.9` 比较可以检查包裹送达的估计概率是否达到 90%。

## 须知

- 请提供状态、附件或两者。没有输入时该动作无法运行。
- 首选评估实体与首选数据生成实体是分开的。支持生成数据的实体不一定支持评估。
- 附件必须是本地媒体或受支持的媒体源，例如摄像头快照。所选实体必须支持附件及其文件类型。

## 自己动手试试

打开 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}，搜索 **Evaluate**，并填写各字段。以 YAML 形式输入 **State** 和 **Questions**，然后选择 **Perform action** 来查看响应。

{% include actions/stuck.md %}

{% include actions/related.md %}
