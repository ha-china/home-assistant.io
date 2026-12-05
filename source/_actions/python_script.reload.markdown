---
title: "重新加载"
action: python_script.reload
domain: python_script
description: "从 `<config>/python_scripts` 文件夹重新加载可用的 Python 脚本。"
---

**Python Scripts: Reload**（Python 脚本：重新加载）动作会从 `<config>/python_scripts` 文件夹重新加载所有 Python 脚本。这是比重启 Home Assistant 更快的方法。

在添加新的 Python 脚本之后，或者更新了 `<config>/python_scripts/services.yaml` 文件之后，请使用此动作。修改现有的 Python 脚本时无需重新加载，因为每次调用脚本时都会运行最新版本。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载 Python 脚本：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Python Scripts: Reload**（Python 脚本：重新加载）。
6. 选择 **Save**（保存）。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `python_script.reload`。它不接受任何选项：

{% example %}
action: |
  action: python_script.reload
{% endexample %}

这会从 `<config>/python_scripts` 文件夹重新加载所有 Python 脚本。

### YAML 中的选项

此动作没有任何选项。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：按需重新加载 Python 脚本

在编写 Python 脚本时，可以运行一个脚本来重新加载它们，这样新添加的脚本或更新后的 `services.yaml` 文件就能立即生效。

- **动作**：Python Scripts: Reload

{% details "YAML example for reloading Python scripts" %}

{% example %}
script: |
  reload_python_scripts:
    alias: "Reload Python scripts"
    sequence:
      - action: python_script.reload
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
