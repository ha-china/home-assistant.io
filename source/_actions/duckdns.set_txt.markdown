---
title: "设置 TXT"
action: duckdns.set_txt
domain: duckdns
description: "设置您的 Duck DNS 子域名的 TXT 记录。"
---

**Duck DNS: Set TXT** 动作会设置您的 Duck DNS 子域名的 TXT 记录。

这主要用于自动化 <abbr title="Automatic Certificate Management Environment">ACME</abbr> DNS-01 验证，此时证书颁发机构会要求您在域名的 TXT 记录中发布一个特定值，以证明您对该域名拥有控制权。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。请在 **Integration ID** 中选择要更新的 Duck DNS 集成。将 **Integration ID** 留空的做法已被弃用，并将在未来的版本中移除。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 TXT 记录：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们会在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Duck DNS: Set TXT**。
6. 选择 **Integration ID**，然后输入 **TXT** 值。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Integration ID:
  description: 要更新的 Duck DNS 集成。
  required: true
TXT:
  description: TXT 记录的值。留空以清除 TXT 记录。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `duckdns.set_txt`。一个基本示例如下：

{% example %}
action: |
  action: duckdns.set_txt
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    txt: LoqXcYV8...jxAjEuX0.9jg46WB3...fm21mqTI
{% endexample %}

这会将您的 Duck DNS 子域名的 TXT 记录设置为给定的值。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要更新的 Duck DNS 集成的 ID。
  required: true
  type: string
txt:
  description: >
    TXT 记录的值。省略以清除 TXT 记录。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：验证完成后清除 TXT 记录

在 <abbr title="Automatic Certificate Management Environment">ACME</abbr> DNS-01 验证完成后清除 TXT 记录，这样验证值就不会继续被发布。

- **动作**：Duck DNS: Set TXT
  - **Integration ID**：您的 Duck DNS 集成
  - **TXT**：留空以清除该记录

{% details "Show example YAML" %}

{% example %}
script: |
  clear_duckdns_txt:
    alias: "Clear the Duck DNS TXT record"
    sequence:
      - action: duckdns.set_txt
        data:
          config_entry_id: YOUR_CONFIG_ENTRY_ID
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
