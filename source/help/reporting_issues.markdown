---
title: "报告问题"
description: "报告关于 Home Assistant 的问题"
related:
  - docs: /docs/configuration/
    title: Configuration.yaml 文件
  - docs: /docs/configuration/troubleshooting/
    title: 启用调试日志
  - docs: /more-info/system-information/
    title: 系统信息
  - url: https://community.home-assistant.io/
    title: 论坛
  - docs: /help/
    title: Bug 跟踪器
---

如果您遇到安装、设置或配置方面的问题，请使用我们的[论坛](https://community.home-assistant.io/)寻求帮助。我们拥有庞大的社区，大家会尽力为您提供帮助。

如果您发现了 bug，请在我们的[跟踪器](/home-assistant/help/#bugs-and-feature-requests)之一中报告。为了帮助您和我们的开发人员快速定位问题，请填写提供的模板。

## 查找系统信息

许多问题报告都需要有关您的 Home Assistant 安装的详细信息。要查找这些信息：

1. 前往 {% my system_health title="**Settings** > **System** > **Repairs**" %}。
2. 在三个点 {% icon "mdi:dots-vertical" %} 菜单中，选择 **System information**。
   - 此[系统信息对话框](/home-assistant/more-info/system-health/)会显示您的 Home Assistant 版本、安装类型、操作系统以及其他系统详细信息。
3. 要复制系统信息，请在对话框底部选择 **Copy** 按钮。
   

## 问题描述

请概述您的问题并告诉我们哪里出了问题。请说明您当时想做什么以及实际发生了什么。

有些集成（integration）需要额外的步骤（安装第三方工具、编译器等）才能使您的设置正常工作。请描述您所采取的步骤，以及必要时重现该问题的步骤。

## 出现该问题的首个 Home Assistant 版本

请提供包含该问题的版本。有关查找版本的说明，请参阅[查找系统信息](#finding-system-information)。

## 最后一个正常工作的 Home Assistant 版本（如果已知）

如果可能，请提供您所知的最后一个正常工作的版本。Home Assistant 发展非常迅速，问题可能已经得到解决，或者是由最近的更改引入的。有关查找版本的说明，请参阅[查找系统信息](#finding-system-information)。

## 运行环境

运行 Home Assistant 有许多不同的方式。在本节中，请说明您使用的是哪一种：{% term "Home Assistant Operating System" %} 还是 Docker 中的 {% term "Home Assistant Container" %}。说明您使用的操作系统会很有帮助，因为并非所有操作系统都得到同等程度的支持。有关如何查找此信息的说明，请参阅[查找系统信息](#finding-system-information)。

## 集成

请添加相关集成文档的链接。例如：

- `random` 传感器的问题：[/integrations/random#sensor](/home-assistant/integrations/random#sensor)。
- `hue` 集成的问题：[/integrations/hue/](/home-assistant/integrations/hue/)。

### 诊断信息

建议在提交问题报告时一并上传[诊断文件](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，以便更快地分类和定位问题。
生成的诊断文件中包含的信息已经过脱敏处理，以避免泄露任何敏感信息，同时仍能帮助开发人员修复问题。

### 与问题相关的 `configuration.yaml` 条目

为了排除配置问题，并让开发人员能够快速测试（或许还能重现）您的问题，请添加 {% term "`configuration.yaml`" %} 文件中的相关部分。该文件位于您的[配置文件夹](/home-assistant/docs/configuration/)中。

```yaml
sensor:
  - platform: random
```

请确保不要发布您的用户名、密码、API 密钥、访问令牌或其他[机密信息](/home-assistant/docs/configuration/secrets/)。

### 回溯和日志信息（如适用）

如果出现问题，在 {% my logs title="**Settings** > **System** > **Logs**" %} 下的日志中会出现所谓的回溯（traceback）或错误消息。请将其包含在内。它以 **Traceback** 开头，可能包含有关错误在代码中何处被触发的信息。

```bash
Traceback (most recent call last):
...
```

在某些情况下，还需要[启用调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)以获取详细的日志来对问题进行分类。
启用此功能后，Home Assistant 将记录大量关于该集成的细粒度信息。这有助于调试和修复问题。
与诊断信息不同，调试日志不会自动脱敏。请确保只包含您认为与问题相关的部分。

[下载日志](/home-assistant/integrations/logger/#viewing-logs)，查看是否有与您的集成相关的错误。

### 其他信息

本节可以包含其他详细信息或其他观察结果。往往一些小细节也能提供帮助。
