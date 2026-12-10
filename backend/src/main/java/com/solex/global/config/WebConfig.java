package com.solex.global.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        // Explicit SPA routes preserve real 404s for missing assets and APIs.
        for (String path : new String[] {"/", "/company", "/solutions", "/industries", "/copper-foil",
                "/technology", "/service", "/concepts", "/concept/a", "/concept/b", "/concept/c"}) {
            registry.addViewController(path).setViewName("forward:/index.html");
        }
    }
}
