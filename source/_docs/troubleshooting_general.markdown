---
title: "常规故障排除"
description: "常规故障排除信息"
related:
  - docs: /docs/configuration/#editing-configurationyaml
    title: 编辑您的配置
  - docs: /integrations/recovery_mode/
    title: 恢复模式集成
  - docs: /docs/locked_out/
    title: 重置您的密码
  - docs: /common-tasks/os/#home-assistant-via-the-command-line
    title: 通过命令行使用 Home Assistant
---

本页面介绍了几种 Home Assistant 运行不符合预期的常见情况，以及如何恢复正常：恢复模式、安全模式和更新缺失。

## Home Assistant 进入了恢复模式

### 症状

您的仪表盘显示一张 **恢复模式已激活** 卡片，而不是您平常看到的卡片。

![仪表盘上恢复模式已激活卡片的截图](/home-assistant/images/docs/troubleshooting/recovery_mode_active.png)

### 说明

当某个问题导致 Home Assistant 无法正常启动时，它会以恢复模式启动。常见原因是 {% term YAML %} 文件（例如 {% term "configuration.yaml" %}）中存在错误。

在恢复模式下，Home Assistant 会忽略您的配置，仅加载最少的一组集成。您的设备和自动化不会运行，但您仍然可以打开用户界面、查看日志、使用应用编辑文件以及恢复备份。

### 解决方法

1. 前往 {% my logs title="**设置** > **系统** > **日志**" %}，查找能说明问题原因的错误信息。它通常会指出导致问题的文件和行号。
2. 修复配置文件中的错误。如果您运行的是 {% term "Home Assistant Operating System" %}，可以使用 Studio Code Server 等应用来[编辑您的配置](/home-assistant/docs/configuration/#editing-configurationyaml)。
3. 重启 Home Assistant。

如果您找不到或无法修复错误，也可以在 {% my backup title="**设置** > **系统** > **备份**" %} 下恢复问题出现之前的备份。

如果您因为忘记密码而被锁在门外，无法通过用户界面编辑配置，请按照[重置密码](/home-assistant/docs/locked_out/)的步骤操作。

## 以安全模式重启 Home Assistant

如果 Home Assistant 运行异常而您找不到原因，可以以安全模式重启它来缩小排查范围。

安全模式会在不加载任何自定义集成、自定义卡片或主题的情况下启动 Home Assistant。如果问题在安全模式下消失，那么原因很可能是其中之一，而不是 Home Assistant 本身。在报告问题之前，请先检查该问题在安全模式下是否仍然出现。

安全模式只持续到下一次重启为止。要退出安全模式，请再次重启 Home Assistant。

您可以通过以下几种方式以安全模式重启：

- 从用户界面：
  - 前往 {% my system_dashboard title="**设置** > **系统**" %}，在右上角选择电源 {% icon "mdi:power" %} 图标。选择 **更多选项**，选择 **以安全模式重启 Home Assistant**，然后选择 **重启**。
  - 其他重启选项，请参阅[重新加载、重启、重新启动和关闭](/home-assistant/common-tasks/general/restarting/)。

- 从[命令行](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)：
  - 运行：
    ```bash
    ha core restart --safe-mode
    ```

- 通过在配置目录中创建文件：
  - 在您的 Home Assistant 配置目录中创建一个名为 `safe-mode` 的空文件，然后重启 Home Assistant。Home Assistant 会在启动时检测到该文件，以安全模式启动，并删除该文件。

## 我看不到任何更新

通常，更新会显示在 **设置** 页面的顶部。如果您在那里看不到更新，可能是 **可见性** 选项被禁用了。

### 解决方法

1. 在 **设置** 页面，在右上角选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **检查更新**。
2. 前往 {% my updates title="**设置** > **系统** > **更新**" %}。
    - 选择更新通知。
    - 选择齿轮 {% icon "mdi:cog-outline" %} 图标，然后将 **可见** 设置为启用。
