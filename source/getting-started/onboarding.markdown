---
title: "Home Assistant 入门引导"
description: "首次设置 Home Assistant。创建您的账户、从备份恢复，或从上次中断的地方继续。"
---

在您的设备上[安装](/home-assistant/installation/) Home Assistant 之后，还有三个步骤即可完成设置。整个入门引导只需几分钟，并且都在浏览器中完成。您无需使用命令行或编写任何代码。

If you close the browser before you finish, open the same address again. Onboarding continues at the step where you left off. If you already created your account, log in with it first.

## Step 1: Open the welcome screen

在浏览器中打开安装指南中显示的地址。

- For {% term "Home Assistant Operating System" %}, this is usually `http://homeassistant.local/`.
  - If Home Assistant does not open at that address, try `http://homeassistant.local:8123/`.
  - If neither address opens, check your router's web interface for the IP address of your Home Assistant device. Then try `http://x.x.x.x/`, and if needed `http://x.x.x.x:8123/`, replacing `x.x.x.x` with that IP address.
  - Result: You now see the **Preparing Home Assistant** page, while Home Assistant downloads its latest version. This might take 20 minutes or more, depending on your hardware and internet connection. Once preparation is finished, the welcome screen is shown.
- For {% term "Home Assistant Container" %}, this is usually `http://YOUR_HOST:8123`, where `YOUR_HOST` is the host name or IP address of the computer running Home Assistant Container.
  - Result: The welcome screen is shown.
- You can also complete the onboarding in the [Home Assistant Companion app](https://companion.home-assistant.io/) on your phone. The app shows the same onboarding screens. To get the app, select **Download our app** on the welcome screen.
- If you run into issues with this step, refer to the [installation troubleshooting](/home-assistant/installation/troubleshooting/).

## 第 2 步：创建新安装或恢复备份

在欢迎界面上，选择是为新安装创建账户，还是恢复备份。

To show the onboarding screens in another language, select the language at the bottom of the screen. Home Assistant also uses this language for the names of the areas that it creates for you.

![Screenshot of the Home Assistant welcome screen.](/home-assistant/images/getting-started/onboarding_preparing_01_.png)

### 为新安装创建账户

要为新安装创建账户：

1. On the welcome screen, select **Create my smart home**.
2. Enter a **Name**, **Username**, and **Password**, and repeat the password under **Confirm password** to create the owner account of Home Assistant.
   - Make sure the username is lowercase and contains no spaces.
   - The **Name** is shown in the interface. You use the **Username** to log in.
   - Store the name, username, and password somewhere safe. You can't recover the owner password from within Home Assistant. If you lose it, refer to [I'm locked out!](/home-assistant/docs/locked_out/#forgot-password).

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

In this last step, you define the location of your home, choose the data that you want to share, and finish your setup. The location of your home is used to create the [home zone](/home-assistant/integrations/zone/#about-the-home-zone). To change it later, refer to [editing zones](/home-assistant/integrations/zone/#adding-a-new-zone-or-editing-zones). To change the country, time zone, or units later, refer to [Home information](/home-assistant/docs/configuration/basic/).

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

   - Sharing is turned off by default. Sharing some of this data helps the Home Assistant project find out which platforms to support and where to focus its efforts.
   - **Usage** and **Statistical data** require **Basic analytics**. Turning on one of them also turns on **Basic analytics**. Turning off **Basic analytics** also turns them off.
   - The data is anonymized and aggregated. To see the charts made from this data, take a look at the [analytics page](https://analytics.home-assistant.io/).
4. Review the final setup screen.
   - If Home Assistant has found compatible devices, you see **We found compatible devices!** and a list of {% term integrations %}. The list shows the integrations that Home Assistant has already added, and the ones it discovered. Examples are integrations for devices on your network and for USB adapters plugged into your system. If your system has Bluetooth, the list can also show integrations for nearby Bluetooth devices. You might need to finish setting up the discovered ones. You can do that later under {% my integrations title="**Settings** > **Devices & services**" %}.
   - The list doesn't show the integrations that Home Assistant adds to every installation. The four integrations listed in [What onboarding sets up](#what-onboarding-sets-up) are examples.
   - If the list is long, the last item shows how many more integrations there are. For example, it shows **+3 more**.
   - If no compatible devices are found, you see **All set!** instead.
5. Select **Finish** to complete onboarding.
   - Result: The **Overview** [dashboard](/home-assistant/dashboards/) opens.

## What onboarding sets up

When you create a new installation, onboarding sets up the following for you:

- The owner account, and a [person](/integrations/person/) with the same name
- Three [areas](/getting-started/concepts-terminology/#areas): **Living Room**, **Kitchen**, and **Bedroom**
- The [home zone](/integrations/zone/#about-the-home-zone), at the location of your home
- A **Map** dashboard in the sidebar
- Four integrations:
  - [Google Translate text-to-speech](/home-assistant/integrations/google_translate/)
  - [Meteorologisk institutt (Met.no)](/home-assistant/integrations/met/), a weather {% term service %} that provides the forecast for your home
  - [Radio Browser](/home-assistant/integrations/radio_browser/)
  - [Shopping list](/home-assistant/integrations/shopping_list/)

{% include getting-started/next_step.html step="Concepts & Terminology" link="/getting-started/concepts-terminology/" %}
