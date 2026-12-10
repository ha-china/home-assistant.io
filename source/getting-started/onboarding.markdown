---
title: "Home Assistant 入门引导"
description: "首次设置 Home Assistant。创建您的账户、从备份恢复，或从上次中断的地方继续。"
---
在您的设备上[安装](/home-assistant/installation/) Home Assistant 之后，还有三个步骤即可完成设置。整个入门引导只需几分钟，并且都在浏览器中完成。您无需使用命令行或编写任何代码。

如果您在完成之前关闭了浏览器，请再次打开同一地址。入门引导会从您上次离开的步骤继续。如果您已经创建了账户，请先使用该账户登录。

## 第 1 步：打开欢迎界面

在浏览器中打开安装指南中显示的地址。

- 对于 {% term "Home Assistant Operating System" %}，通常是 `http://homeassistant.local/`.
  - 如果 Home Assistant 未在该地址打开，请尝试 `http://homeassistant.local:8123/`.
  - 如果两个地址都无法打开，请检查路由器的 Web 界面，找到 Home Assistant 设备的 IP 地址。然后尝试 `http://x.x.x.x/`, and if needed `http://x.x.x.x:8123/`,，将 `x.x.x.x` 替换为该 IP 地址。
  - 结果：您现在会看到 **Preparing Home Assistant** 页面，同时 Home Assistant 正在下载其最新版本。根据您的硬件和互联网连接情况，这可能需要 20 分钟或更长时间。准备完成后，将显示欢迎界面。
- 对于 {% term "Home Assistant Container" %}，通常是 `http://YOUR_HOST:8123`, where `YOUR_HOST` 是运行 Home Assistant Container 的计算机的主机名或 IP 地址。
  - 结果：将显示欢迎界面。
- 您也可以在手机上的 [Home Assistant Companion 应用](https://companion.home-assistant.io/)中完成入门引导。该应用会显示相同的入门引导界面。要获取该应用，请在欢迎界面上选择 **Download our app**。
- 如果您在此步骤中遇到问题，请参阅[安装故障排除](/home-assistant/installation/troubleshooting/)。

## 第 2 步：创建新安装或恢复备份

在欢迎界面上，选择是为新安装创建账户，还是恢复备份。

要以其他语言显示入门引导界面，请在屏幕底部选择语言。Home Assistant 也会使用该语言来命名它为您创建的区域。

![Home Assistant 欢迎界面的截图。](/home-assistant/images/getting-started/onboarding_preparing_01_.png)

### 为新安装创建账户

要为新安装创建账户：

1. 在欢迎界面上，选择 **Create my smart home**。
2. 输入 **Name**、**Username** 和 **Password**，并在 **Confirm password** 下再次输入密码，以创建 Home Assistant 的所有者账户。
   - 确保用户名使用小写且不包含空格。
   - **Name** 会显示在界面中。您使用 **Username** 登录。
   - 请将名称、用户名和密码保存在安全的地方。您无法在 Home Assistant 内部恢复所有者密码。如果丢失，请参阅[我被锁定了！](/home-assistant/docs/locked_out/#forgot-password)。

   ![创建用户表单截图。](/home-assistant/images/getting-started/onboarding_username.png)

3. 选择 **Create account**。
   - 结果：Home Assistant 的所有者账户已创建。
   - 该账户是管理员账户，始终可以更改所有设置。

### 从备份恢复配置

要恢复之前安装的备份：

1. 在欢迎界面上，在 **Or restore** 下选择 **Upload backup** 或 **Home Assistant Link**。
2. 有关步骤，请参阅[入门引导期间恢复备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup-during-onboarding)。
   - 如果您使用的是 Home Assistant Yellow，请遵循[关于从备份恢复或迁移的 Yellow 文档](https://support.nabucasa.com/hc/articles/25454643790237)。
   - 如果您使用的是 Home Assistant Green，请遵循[关于从备份恢复或迁移的 Green 文档](https://support.nabucasa.com/hc/articles/25160431579165)。

## 第 3 步：完成设置

在这最后一步中，您将定义您家的位置、选择您愿意共享的数据，并完成设置。您家的位置用于创建[家庭地理位置区域](/home-assistant/integrations/zone/#about-the-home-zone)。要稍后更改，请参阅[编辑地理位置区域](/home-assistant/integrations/zone/#adding-a-new-zone-or-editing-zones)。要稍后更改国家、时区或单位，请参阅[家庭信息](/home-assistant/docs/configuration/basic/)。

1. 输入您家的位置。请执行以下操作之一：
   - 在 **Search address** 下搜索您的地址。
   - 选择搜索字段末尾的 **Detect** {% icon "mdi:crosshairs-gps" %}，让 Home Assistant 检测您家的位置。
     - 如果您的浏览器可以共享其位置（例如，当您通过 HTTPS 访问 Home Assistant 时），浏览器可能会请求共享位置的权限。
     - 否则，Home Assistant 会询问是否允许它通过向外部服务发出一次性请求来检测您的位置。确认以继续。
   - 将地图上的家标记 {% icon "mdi:home" %} 拖动到您家的位置。
2. 选择 **Next**。
   - 如果 Home Assistant 无法根据您的位置确定国家或时区，它会进行询问，以便使用正确的单位。选择您的 **Country**，以及（如果显示）您的 **Time zone**，然后选择 **Next**。
3. 在 **Help us help you** 界面上，选择您愿意共享的信息，然后选择 **Next**。

   ![Help us help you 界面截图，包含共享基本分析、使用情况、统计数据和诊断信息的选项。](/home-assistant/images/getting-started/onboarding_share_anonymized_info.png)

   - 共享默认处于关闭状态。共享其中一些数据有助于 Home Assistant 项目了解应支持哪些平台以及应将精力集中在何处。
   - **Usage** 和 **Statistical data** 需要 **Basic analytics**。开启其中一项也会开启 **Basic analytics**。关闭 **Basic analytics** 也会关闭它们。
   - 数据经过匿名化和聚合处理。要查看根据这些数据生成的图表，请查看[分析页面](https://analytics.home-assistant.io/)。
4. 查看最终设置界面。
   - 如果 Home Assistant 找到了兼容的设备，您会看到 **We found compatible devices!** 以及一个 {% term integrations %} 列表。该列表显示 Home Assistant 已添加的集成以及它发现的集成。例如，针对您网络中设备的集成以及插入您系统的 USB 适配器的集成。如果您的系统具有蓝牙，该列表还可以显示附近蓝牙设备的集成。您可能需要完成已发现集成的设置。您可以稍后在 {% my integrations title="**Settings** > **Devices & services**" %} 下完成。
   - 该列表不会显示 Home Assistant 为每个安装添加的集成。[入门引导会设置什么](#what-onboarding-sets-up)中列出的四个集成就是示例。
   - 如果列表很长，最后一项会显示还有多少个集成。例如，它会显示 **+3 more**。
   - 如果未找到兼容的设备，您会看到 **All set!**。
5. 选择 **Finish** 以完成入门引导。
   - 结果：将打开 **Overview** [仪表盘](/home-assistant/dashboards/)。

## 入门引导会设置什么

当您创建新安装时，入门引导会为您设置以下内容：

- 所有者账户，以及一个同名的[人员](/integrations/person/)
- 三个[区域](/getting-started/concepts-terminology/#areas)：**Living Room**、**Kitchen** 和 **Bedroom**
- [家庭地理位置区域](/integrations/zone/#about-the-home-zone)，位于您家的位置
- 侧边栏中的 **Map** 仪表盘
- 四个集成：
  - [Google Translate 文本转语音](/home-assistant/integrations/google_translate/)
  - [Meteorologisk institutt (Met.no)](/home-assistant/integrations/met/)，一个天气 {% term service %}，可提供您家的天气预报
  - [Radio Browser](/home-assistant/integrations/radio_browser/)
  - [购物清单](/home-assistant/integrations/shopping_list/)

{% include getting-started/next_step.html step="Concepts & Terminology" link="/getting-started/concepts-terminology/" %}
