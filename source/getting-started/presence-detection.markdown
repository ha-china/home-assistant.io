---
title: "设置存在检测"
description: "在 Home Assistant 中设置存在检测，以便在人们到家或离开时触发自动化。"
---

存在检测让 Home Assistant 知道谁在家以及他们在哪里。这是你能提供给智能家居的最有用的信息之一，因为它能让你的自动化对人们的到来和离开做出反应：

- 当你的孩子到达学校时收到通知
- 当你下班离开时打开空调

<p class='img'>
    <img src="/home-assistant/images/dashboards/map-card.png" alt="Screenshot of the Map dashboard in Home Assistant showing four people, two of them at the home zone, one at a shop zone, and one on their own."/>
    地图仪表盘，显示一个家庭地理位置区域、一个商店地理位置区域以及四个人的位置。
</p>

## 关于设置地理位置区域存在检测

设置地理位置区域存在检测有多种方法。一种方法是在手机上运行一个应用，向你的 Home Assistant 实例发送详细的位置信息。另一种检测存在的方法是检查哪些 {% term devices %} 连接到了网络。如果你有一台[受支持的路由器](/home-assistant/integrations/category/presence_location/network_presence/)，就可以这样做。通过利用路由器已经掌握的信息，你可以检测人们是否在家。

## 使用手机添加地理位置区域存在检测

### 前提条件

- [已安装 Home Assistant](/home-assistant/installation/)
- [已完成入门引导步骤](/home-assistant/getting-started/onboarding/)
- [已启用远程访问](/home-assistant/docs/configuration/remote/)
  - 最简单的方法是启用
    - [Home Assistant Link](https://nabucasa.com/config/)
- 手机：
  - Android（Android 6 或更高版本）或 iPhone（iOS 16.4 或更高版本）
  - 带有互联网访问功能的手机套餐
  - 能够访问运行 Home Assistant 的本地网络
- 在手机上[安装了 Home Assistant Companion 应用](https://companion.home-assistant.io/docs/getting_started/)。
  - 在设置过程中，请确保授予**位置访问权限**。
    - 位置访问权限会为该设备创建一个 `device_tracker` 实体（entity）。此实体可用于自动化和条件中。

### 使用手机添加地理位置区域存在检测

1. 在手机上打开 Home Assistant Companion 应用并登录你的 Home Assistant 实例。
2. 当应用请求位置权限时，选择**分享我的位置**。
   - 然后，允许始终访问位置，这样即使应用未打开，Home Assistant 也能获取你的位置：
     - 在 iPhone 上，先选择**使用应用期间允许**，然后当手机再次询问时选择**始终允许**。
     - 在 Android 6 到 9 上，选择**允许**。这也会在应用未打开时允许位置访问。
     - 在 Android 10 上，选择**始终允许**。
     - 在 Android 11 及更高版本上，第一次提示不会提供**始终允许**选项。请允许在使用应用期间访问。然后，在手机设置中该应用的位置权限里，选择**始终允许**。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，查找新添加的集成（integration）：**Mobile App**。
   - 选择 **Mobile App** 集成，然后选择你的手机。
   - 结果：设备页面打开。你会看到你的手机名称及其实体。
4. 要在地图上查看手机的位置，请打开**地图**仪表盘。
   - 你现在会在地图上看到一个带有你的照片或姓名首字母的标记。
   - 它悬浮在手机的当前位置上方。在**人员**下，你被列为**我**。
   - 要查看详细信息，请选择该标记，然后选择**更多信息**。
     - 打开**属性**列表，查看手机的**纬度**、**经度**以及信息的**来源**。
     - 来源是该设备的 `device_tracker` 实体，例如 `device_tracker.pixel_7_pro`。
5. 要查看实体详情和历史记录，请前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}，在搜索框中输入 `devi`，然后从列表中选择你的 `device_tracker` 实体。
6. 检查你的[地理位置区域](/home-assistant/integrations/zone/)，为自动化做好准备。
   - 你的家庭地理位置区域在入门引导时已设置，但你可以编辑它。
   - 如果你想基于其他地理位置区域进行自动化，可以添加其他区域。
     - 例如，如果你想在离开办公室时启动供暖，可以添加一个名为 **Office** 的地理位置区域。
     - 在这种情况下，离开办公室区域将是一个自动化 {% term trigger %}。
     - 你也可以将位置信息用作自动化 {% term condition %}，例如，当你有一个在日落时开灯的自动化，但仅在你在家时才执行。

## 为家中的其他人员添加存在检测

1. 对于每个需要存在检测的人员，添加一个设备追踪器（例如，他们的手机）。
   - 你也可以使用智能手表进行存在检测。为此，请在该设备上安装 [Home Assistant Companion 应用](https://companion.home-assistant.io/docs/getting_started/)。请确保允许位置追踪。
   - 要将其用于家庭以外的地理位置区域存在检测，智能手表需要移动数据套餐。
2. 前往 {% my people title="**Settings** > **People**" %} 并选择该人员。
3. 向下滚动，在**选择属于此人员的设备**下，选择该设备。

{% include getting-started/next_step.html step="Join the Community" link="/getting-started/join-the-community/" %}
