---
title: "从仪表盘启动 Assist"
related:
  - docs: /voice_control/android/
    title: Android 上的 Assist
  - docs: /voice_control/voice_remote_local_assistant/
    title: 创建本地助理
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: 使用 Home Assistant Link 创建助理
  - docs: /voice_control/voice_remote_expose_devices/
    title: 将实体暴露给语音助理
  - docs: /voice_control/best_practices/
    title: Assist 最佳实践
---

如果您在 kiosk 模式下使用 Home Assistant，例如将平板电脑挂在墙上，则无法访问右上角的 Assist 图标。在这种情况下，请使用仪表盘按钮来启动 Assist。

## 前提条件

- 您已经设置了一个助理（assistant）。例如，通过 [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或[本地助理](/home-assistant/voice_control/voice_remote_local_assistant/)。
- 您想要通过 Assist 控制的设备已[暴露给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/)。

## 在仪表盘上添加 Assist 按钮

1. 在您的仪表盘上，选择 {% icon "mdi:pencil" %} 按钮。
2. 如果这是您第一次编辑仪表盘，请在**编辑仪表盘**对话框中，转到三点 {% icon "mdi:dots-vertical" %} 菜单并选择**接管控制**。
3. 根据您正在编辑的视图类型，执行以下操作之一：
     - 在分区（sections）视图中，选择**新分区**下方的 {% icon "mdi:plus" %} 按钮。
     - 在瀑布流（masonry）、面板（panel）或侧边栏（sidebar）视图中，选择视图右下角的**添加卡片**。
4. 在对话框的**按卡片**选项卡中，选择**按钮**卡片。
5. 清空**实体**字段。
6. 在**名称**中，选择**+ 添加**并输入卡片的名称，例如 *Assist - listen*。
7. 从**图标**下拉列表中选择一个图标，例如 `mdi:account-tie-voice`。
8. 在**交互**部分：
   - 选择所需的点按行为，并在相关下拉列表中选择 **Assist**。
   - 从**助理**下拉列表中选择您要使用的助理，例如 **Home Assistant Link**。
     - 您可以使用之前设置的任何助理。
     - 如果您有不同语言的助理，可以为每种语言添加一个按钮。
   - 如果您要使用语音与 Assist 交互，请启用**开始聆听**。如果您不想使用语音而只想输入文字，则无需启用聆听。
9. 选择**保存**。
10. 在右上角，选择**完成**以保存对仪表盘的更改。
