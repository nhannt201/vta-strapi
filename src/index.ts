import type { Core } from "@strapi/strapi";

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      // Check if site-config data already exists
      const existingSiteConfig = await strapi
        .documents("api::site-config.site-config")
        .findFirst();

      if (!existingSiteConfig) {
        console.log(
          "🚀 Initializing default site configuration for Vietnam Tickets..."
        );

        // Default robots.txt content - allowing all bots for better SEO
        const defaultRobots = `User-agent: *
Allow: /

# Sitemap
Sitemap: https://vietnamtickets.vn/sitemap.xml

# Specific rules for better crawling
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

# Block access to admin and api paths
User-agent: *
Disallow: /admin/
Disallow: /api/
Disallow: /uploads/
Disallow: /*.json$`;

        // Create default site configuration
        const defaultSiteConfig = {
          robots: defaultRobots,
          seoConfig: {
            siteUrl: "https://datvevietnam.vn/",
            siteName: "Vietnam Tickets",
            siteAuthor: "",
            siteKeywords: "vé máy bay",
            allowIndexing: false,
            titleTemplate: "%s | Vietnam Tickets",
            siteDescription: "Vietnam TicketsVietnam TicketsVietnam Tickets",
            useTitleTemplate: false,
          },
          contactConfig: {
            branches: [
              {
                id: 1,
                name: "Trụ sở chính - Hà Nội",
                address:
                  "Tầng 10, Tòa nhà FPT, số 17 Duy Tân, Cầu Giấy, Hà Nội",
                phone: "+84 24 3946 1234",
                email: "hanoi@vietnamtickets.vn",
                hours: "Thứ 2 - Chủ nhật: 8:00 - 22:00",
                image: "/uploads/default-office.jpg",
                mapUrl: "https://maps.google.com/?q=17+Duy+Tan+Cau+Giay+Ha+Noi",
              },
              {
                id: 2,
                name: "Chi nhánh TP.HCM",
                address:
                  "Tầng 15, Tòa nhà Bitexco Financial Tower, 2 Hải Triều, Quận 1, TP.HCM",
                phone: "+84 28 3822 5678",
                email: "hcm@vietnamtickets.vn",
                hours: "Thứ 2 - Chủ nhật: 8:00 - 22:00",
                image: "/uploads/default-office-hcm.jpg",
                mapUrl:
                  "https://maps.google.com/?q=Bitexco+Financial+Tower+Ho+Chi+Minh",
              },
            ],
            faqItems: [
              {
                question: "Làm thế nào để đặt vé máy bay?",
                answer:
                  "Bạn có thể đặt vé máy bay trực tuyến trên website vietnamtickets.vn hoặc gọi hotline 1900 1234 để được hỗ trợ.",
              },
              {
                question: "Tôi có thể thay đổi hoặc hủy vé không?",
                answer:
                  "Việc thay đổi hoặc hủy vé tùy thuộc vào điều kiện vé của từng hãng hàng không. Vui lòng liên hệ với chúng tôi để được tư vấn cụ thể.",
              },
              {
                question: "Có những phương thức thanh toán nào?",
                answer:
                  "Chúng tôi hỗ trợ thanh toán qua thẻ tín dụng, chuyển khoản ngân hàng, ví điện tử và thanh toán tại văn phòng.",
              },
            ],
            messengerUrl: "https://m.me/VietnamTicketsGlobal/",
            supportEmail: "support@vietnamtickets.vn",
            mainPhone: "+84 1900 1234",
            whatsappUrl: "https://wa.me/841234567890",
            socialLinks: {
              facebook: "https://facebook.com/vietnamtickets",
              instagram: "https://instagram.com/vietnamtickets",
              twitter: "https://twitter.com/vietnamtickets",
              youtube: "https://youtube.com/@vietnamtickets",
              linkedin: "https://linkedin.com/company/vietnamtickets",
              tiktok: "https://tiktok.com/@vietnamtickets",
              zalo: "https://zalo.me/vietnamtickets",
            },
            showFixedActionButtons: true,
          },
          footerConfig: {
            columns: [
              {
                id: 1,
                links: [
                  {
                    id: 1,
                    url: "/ve-may-bay",
                    label: "Vé máy bay",
                    order: 1,
                  },
                  {
                    id: 2,
                    url: "#",
                    label: "Khách sạn",
                    order: 2,
                  },
                  {
                    id: 3,
                    url: "#",
                    label: "Tour du lịch",
                    order: 3,
                  },
                  {
                    id: 4,
                    url: "#",
                    label: "Dịch vụ visa",
                    order: 4,
                  },
                ],
                order: 1,
                title: "Dịch vụ của chúng tôi",
              },
              {
                id: 2,
                links: [
                  {
                    id: 1,
                    url: "/chinh-sach-quyen-rieng-tu",
                    label: "Chính sách",
                    order: 1,
                  },
                  {
                    id: 2,
                    url: "/dieu-khoan-dich-vu",
                    label: "Điều khoản",
                    order: 2,
                  },
                  {
                    id: 3,
                    url: "/tin-tuc",
                    label: "Tin tức du lịch",
                    order: 3,
                  },
                ],
                order: 2,
                title: "Liên kết nhanh",
              },
            ],
            companyName: "CÔNG TY CỔ PHẦN VIỆT NAM TICKETS",
            description:
              "Việt Nam Tickets là đơn vị hàng đầu trong lĩnh vực đặt vé máy bay, tour du lịch, khách sạn trong và ngoài nước.",
            showSocialIcons: true,
            showPaymentPartners: true,
          },
          headerConfig: {
            customNavItems: [],
            showDefaultItems: true,
            defaultItemTitles: {},
          },
        };

        // Create the site config entry
        await strapi.documents("api::site-config.site-config").create({
          data: defaultSiteConfig,
        });

        console.log("✅ Default site configuration created successfully!");
      } else {
        console.log(
          "ℹ️ Site configuration already exists, skipping initialization."
        );
      }

      // Check if static-page data already exists
      const existingStaticPage = await strapi
        .documents("api::static-page.static-page")
        .findFirst();

      if (!existingStaticPage) {
        console.log(
          "🚀 Initializing default static page configuration for Vietnam Tickets..."
        );

        // Create default static page configuration
        const defaultStaticPageConfig = {
          privacyPolicy: {
            title: "Chính sách quyền riêng tư",
            keywords: "quyền riêng tư, chính sách, thông tin cá nhân",
            sections: [],
            description: "Chính sách quyền riêng tư của chúng tôi",
          },
          terms: {
            title: "Điều khoản dịch vụ",
            keywords: "điều khoản, dịch vụ, quy định",
            sections: [],
            description: "Điều khoản dịch vụ của chúng tôi",
          },
          flightPage: {
            title: "Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ",
            keywords:
              "vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi",
            oneWayText: " - Một chiều",
            description:
              "Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.",
            indexFollow: false,
            defaultOrigin: "HAN",
            roundTripText: " - Khứ hồi",
            routeTitleFormat: "Vé máy bay [origin] đi [destination]",
            defaultDestination: "SGN",
          },
          newsPage: {
            title: "Tin tức du lịch - Vietnam Tickets",
            keywords: "tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets",
            description:
              "Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.",
            indexFollow: true,
            postsPerPage: 8,
          },
          searchPage: {
            title: "Tìm kiếm - Vietnam Tickets",
            keywords: "tìm kiếm, vé máy bay, khách sạn, tour du lịch",
            description:
              "Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets",
            indexFollow: false,
            searchResultText: 'Kết quả tìm kiếm cho "[keyword]"',
          },
        };

        // Create the static page entry
        await strapi.documents("api::static-page.static-page").create({
          data: defaultStaticPageConfig,
        });

        console.log("✅ Default static page configuration created successfully!");
      } else {
        console.log(
          "ℹ️ Static page configuration already exists, skipping initialization."
        );
      }

      // Check and create default user roles
      console.log("🚀 Checking and creating default user roles...");

      const defaultRoles = [
        { name: 'admin', description: 'Quản trị viên hệ thống' },
        { name: 'collaborator', description: 'Cộng tác viên nội dung' },
        { name: 'editor', description: 'Biên tập viên nội dung' },
      ];

      // Helper function to create permissions for a role
      const createPermissions = async (role, permissions) => {
        // Get all existing permissions for this role
        const existingPermissions = await strapi
          .documents('plugin::users-permissions.permission')
          .findMany({
            filters: {
              role: role.documentId
            }
          });

        // Create a map of existing permissions by action
        const existingPermissionMap = new Map();
        existingPermissions.forEach(perm => {
          existingPermissionMap.set(perm.action, perm);
        });

        for (const permission of permissions) {
          const existingPermission = existingPermissionMap.get(permission.action);
          
          if (permission.enabled) {
            // If permission should be enabled and doesn't exist, create it
            if (!existingPermission) {
              await strapi
                .documents('plugin::users-permissions.permission')
                .create({
                  data: {
                    action: permission.action,
                    role: role.documentId
                  }
                });
            }
            // If permission exists and should be enabled, no action needed (it's already enabled by existing)
          } else {
            // If permission should be disabled and exists, delete it
            if (existingPermission) {
              await strapi
                .documents('plugin::users-permissions.permission')
                .delete({
                  documentId: existingPermission.documentId
                });
            }
            // If permission doesn't exist and should be disabled, no action needed
          }
        }
      };

      for (const roleData of defaultRoles) {
        // Use document service to find existing role
        let role = await strapi
          .documents('plugin::users-permissions.role')
          .findFirst({
            filters: { name: roleData.name }
          });

        if (!role) {
          // Create new role using document service
          role = await strapi
            .documents('plugin::users-permissions.role')
            .create({
              data: {
                name: roleData.name,
                description: roleData.description,
                type: roleData.name, // type field is required for users-permissions roles
              }
            });
          console.log(`✅ Đã tạo role: ${roleData.name}`);
        } else {
          console.log(`ℹ️ Role "${roleData.name}" đã tồn tại, đang cập nhật permissions...`);
        }

        // Set permissions based on role
        if (roleData.name === 'admin') {
          // Admin có toàn quyền trên tất cả collection
          const adminPermissions = [
            // API permissions - toàn quyền
            { action: 'api::category.category.find', enabled: true },
            { action: 'api::category.category.findOne', enabled: true },
            { action: 'api::category.category.create', enabled: true },
            { action: 'api::category.category.update', enabled: true },
            { action: 'api::category.category.delete', enabled: true },
            
            { action: 'api::media-virtual-folder.media-virtual-folder.find', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.findOne', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.create', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.update', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.delete', enabled: true },
            
            { action: 'api::news-article.news-article.find', enabled: true },
            { action: 'api::news-article.news-article.findOne', enabled: true },
            { action: 'api::news-article.news-article.create', enabled: true },
            { action: 'api::news-article.news-article.update', enabled: true },
            { action: 'api::news-article.news-article.delete', enabled: true },
            
            { action: 'api::subscription.subscription.find', enabled: true },
            { action: 'api::subscription.subscription.findOne', enabled: true },
            { action: 'api::subscription.subscription.create', enabled: true },
            { action: 'api::subscription.subscription.update', enabled: true },
            { action: 'api::subscription.subscription.delete', enabled: true },
            
            { action: 'api::tag.tag.find', enabled: true },
            { action: 'api::tag.tag.findOne', enabled: true },
            { action: 'api::tag.tag.create', enabled: true },
            { action: 'api::tag.tag.update', enabled: true },
            { action: 'api::tag.tag.delete', enabled: true },

            { action: 'api::site-config.site-config.find', enabled: true },
            { action: 'api::site-config.site-config.update', enabled: true },
            
            { action: 'api::static-page.static-page.find', enabled: true },
            { action: 'api::static-page.static-page.update', enabled: true },
            
            // Users permissions - Admin có toàn quyền quản lý user và role
            { action: 'plugin::users-permissions.user.me', enabled: true },
            { action: 'plugin::users-permissions.user.find', enabled: true },
            { action: 'plugin::users-permissions.user.findOne', enabled: true },
            { action: 'plugin::users-permissions.user.create', enabled: true },
            { action: 'plugin::users-permissions.user.update', enabled: true },
            { action: 'plugin::users-permissions.user.delete', enabled: true },
            { action: 'plugin::users-permissions.user.count', enabled: true },
            
            // Role management
            { action: 'plugin::users-permissions.role.find', enabled: true },
            { action: 'plugin::users-permissions.role.findOne', enabled: true },
            { action: 'plugin::users-permissions.role.create', enabled: true },
            { action: 'plugin::users-permissions.role.update', enabled: true },
            { action: 'plugin::users-permissions.role.delete', enabled: true },
            
            // Permission management
            { action: 'plugin::users-permissions.permission.find', enabled: true },
            { action: 'plugin::users-permissions.permission.findOne', enabled: true },
            { action: 'plugin::users-permissions.permission.create', enabled: true },
            { action: 'plugin::users-permissions.permission.update', enabled: true },
            { action: 'plugin::users-permissions.permission.delete', enabled: true },
            
            // Authentication actions
            { action: 'plugin::users-permissions.auth.register', enabled: true },
            { action: 'plugin::users-permissions.auth.login', enabled: true },
            { action: 'plugin::users-permissions.auth.callback', enabled: true },
            { action: 'plugin::users-permissions.auth.connect', enabled: true },
            { action: 'plugin::users-permissions.auth.forgotPassword', enabled: true },
            { action: 'plugin::users-permissions.auth.resetPassword', enabled: true },
            { action: 'plugin::users-permissions.auth.changePassword', enabled: true },
            { action: 'plugin::users-permissions.auth.emailConfirmation', enabled: true },
            { action: 'plugin::users-permissions.auth.sendEmailConfirmation', enabled: true },
            
            // Upload permissions - Admin có toàn quyền upload
            { action: 'plugin::upload.content-api.find', enabled: true },
            { action: 'plugin::upload.content-api.upload', enabled: true },
            { action: 'plugin::upload.content-api.findOne', enabled: true },
            { action: 'plugin::upload.content-api.destroy', enabled: true },
          ];
          
          await createPermissions(role, adminPermissions);
          
        } else if (roleData.name === 'editor') {
          // Editor có toàn quyền trên category, media-virtual-folder, news-article, subscription, tag và /me
          const editorPermissions = [
            // Toàn quyền trên các collection
            { action: 'api::category.category.find', enabled: true },
            { action: 'api::category.category.findOne', enabled: true },
            { action: 'api::category.category.create', enabled: true },
            { action: 'api::category.category.update', enabled: true },
            { action: 'api::category.category.delete', enabled: true },
            
            { action: 'api::media-virtual-folder.media-virtual-folder.find', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.findOne', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.create', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.update', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.delete', enabled: true },
            
            { action: 'api::news-article.news-article.find', enabled: true },
            { action: 'api::news-article.news-article.findOne', enabled: true },
            { action: 'api::news-article.news-article.create', enabled: true },
            { action: 'api::news-article.news-article.update', enabled: true },
            { action: 'api::news-article.news-article.delete', enabled: true },
            
            { action: 'api::subscription.subscription.find', enabled: true },
            { action: 'api::subscription.subscription.findOne', enabled: true },
            { action: 'api::subscription.subscription.create', enabled: true },
            { action: 'api::subscription.subscription.update', enabled: true },
            { action: 'api::subscription.subscription.delete', enabled: true },
            
            { action: 'api::tag.tag.find', enabled: true },
            { action: 'api::tag.tag.findOne', enabled: true },
            { action: 'api::tag.tag.create', enabled: true },
            { action: 'api::tag.tag.update', enabled: true },
            { action: 'api::tag.tag.delete', enabled: true },
            
            // Users permissions - cá nhân
            { action: 'plugin::users-permissions.user.me', enabled: true },
            { action: 'plugin::users-permissions.auth.changePassword', enabled: true },
            { action: 'plugin::users-permissions.user.update', enabled: true },
            
            // Upload permissions - Editor có toàn quyền upload
            { action: 'plugin::upload.content-api.find', enabled: true },
            { action: 'plugin::upload.content-api.upload', enabled: true },
            { action: 'plugin::upload.content-api.findOne', enabled: true },
            { action: 'plugin::upload.content-api.destroy', enabled: true },
          ];
          
          await createPermissions(role, editorPermissions);
          
        } else if (roleData.name === 'collaborator') {
          // Collaborator có quyền hạn chế
          const collaboratorPermissions = [
            // Chỉ xem category và media-virtual-folder
            { action: 'api::category.category.find', enabled: true },
            { action: 'api::category.category.findOne', enabled: true },
            { action: 'api::category.category.create', enabled: false },
            { action: 'api::category.category.update', enabled: false },
            { action: 'api::category.category.delete', enabled: false },
            
            // media-virtual-folder: có quyền update, create, không có quyền xóa
            { action: 'api::media-virtual-folder.media-virtual-folder.find', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.findOne', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.create', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.update', enabled: true },
            { action: 'api::media-virtual-folder.media-virtual-folder.delete', enabled: false },
            
            // news-article: có quyền update, create, không có quyền xóa
            { action: 'api::news-article.news-article.find', enabled: true },
            { action: 'api::news-article.news-article.findOne', enabled: true },
            { action: 'api::news-article.news-article.create', enabled: true },
            { action: 'api::news-article.news-article.update', enabled: true },
            { action: 'api::news-article.news-article.delete', enabled: false },
            
            // tag: có quyền update, create, không có quyền xóa
            { action: 'api::tag.tag.find', enabled: true },
            { action: 'api::tag.tag.findOne', enabled: true },
            { action: 'api::tag.tag.create', enabled: true },
            { action: 'api::tag.tag.update', enabled: true },
            { action: 'api::tag.tag.delete', enabled: false },
            
            // Users permissions - cá nhân
            { action: 'plugin::users-permissions.user.me', enabled: true },
            { action: 'plugin::users-permissions.auth.changePassword', enabled: true },
            { action: 'plugin::users-permissions.user.update', enabled: true },
            
            // Upload permissions - Collaborator có quyền upload nhưng không được destroy
            { action: 'plugin::upload.content-api.find', enabled: true },
            { action: 'plugin::upload.content-api.upload', enabled: true },
            { action: 'plugin::upload.content-api.findOne', enabled: true },
            { action: 'plugin::upload.content-api.destroy', enabled: false },


          ];
          
          await createPermissions(role, collaboratorPermissions);
        }

        console.log(`✅ Đã cập nhật permissions cho role: ${roleData.name}`);
      }

      console.log("✅ Hoàn thành kiểm tra và tạo default roles!");

      // Check and create default admin user for users-permissions
      console.log("🚀 Checking and creating default admin user for users-permissions...");

      // Find existing admin user
      const existingAdmin = await strapi
        .documents('plugin::users-permissions.user')
        .findFirst({
          filters: { email: 'admin@gmail.com' }
        });

      if (!existingAdmin) {
        // Find admin role
        const adminRole = await strapi
          .documents('plugin::users-permissions.role')
          .findFirst({
            filters: { name: 'admin' }
          });
        
        if (adminRole) {
          // Create admin user using document service
          await strapi
            .documents('plugin::users-permissions.user')
            .create({
              data: {
                username: 'admin',
                email: 'admin@gmail.com',
                password: 'admin@123',
                confirmed: true,
                blocked: false,
                role: adminRole.documentId, // Use documentId instead of id in v5
              }
            });
          console.log('✅ Đã tạo người dùng admin mặc định cho users-permissions (admin@gmail.com / admin@123)');
        } else {
          console.log('⚠️ Không tìm thấy role "admin", bỏ qua tạo user admin cho users-permissions');
        }
      } else {
        console.log('ℹ️ Người dùng admin cho users-permissions đã tồn tại, bỏ qua tạo mới.');
      }

      console.log("✅ Hoàn thành kiểm tra và tạo default admin user cho users-permissions!");

      // Check and create default super admin user for Strapi admin panel
      console.log("🚀 Checking and creating default super admin user for Strapi admin panel...");

      // Find existing Strapi admin user - check with correct email
      const existingStrapiAdmin = await strapi.db.query('admin::user').findOne({
        where: { email: 'admin@gmail.com' }
      });

      if (!existingStrapiAdmin) {
        try {
          // Create super admin user for Strapi admin panel using admin service
          const superAdminRole = await strapi.db.query('admin::role').findOne({
            where: { code: 'strapi-super-admin' }
          });

          if (superAdminRole) {
            const hashedPassword = await strapi.admin.services.auth.hashPassword('admin@123');
            
            await strapi.db.query('admin::user').create({
              data: {
                firstname: 'Super',
                lastname: 'Admin',
                username: 'admin',
                email: 'admin@gmail.com',
                password: hashedPassword,
                isActive: true,
                blocked: false,
                roles: [superAdminRole.id]
              }
            });
            console.log('✅ Đã tạo super admin mặc định cho Strapi admin panel (admin@gmail.com / admin@123)');
          } else {
            console.log('⚠️ Không tìm thấy super admin role');
          }
        } catch (adminError) {
          console.log('⚠️ Lỗi khi tạo super admin user cho Strapi admin panel:', adminError.message);
          console.log('💡 Có thể super admin user cần được tạo thủ công qua CLI: npm run strapi admin:create-user');
        }
      } else {
        console.log('ℹ️ Super admin user cho Strapi admin panel đã tồn tại, bỏ qua tạo mới.');
      }

      console.log("✅ Hoàn thành kiểm tra và tạo default super admin user cho Strapi admin panel!");

    } catch (error) {
      console.error("❌ Error during bootstrap:", error);
    }
  },
};
