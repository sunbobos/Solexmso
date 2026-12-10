package com.solex;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class SiteApplicationTest {
    @Autowired MockMvc mvc;

    @Test void healthIsPublicAndUsesCommonContract() throws Exception {
        mvc.perform(get("/api/health")).andExpect(status().isOk())
            .andExpect(jsonPath("$.success").value(true))
            .andExpect(jsonPath("$.data.status").value("UP"))
            .andExpect(header().string("X-Content-Type-Options", "nosniff"));
    }

    @Test void publicPageDeepLinksForwardToSpa() throws Exception {
        for (String path : new String[] {"/", "/company", "/solutions", "/industries", "/copper-foil",
                "/technology", "/service", "/concepts", "/concept/a", "/concept/b", "/concept/c"}) {
            mvc.perform(get(path)).andExpect(forwardedUrl("/index.html"));
        }
    }

    @Test void missingApiAndAssetDoNotReturnSpaHtml() throws Exception {
        mvc.perform(get("/api/missing")).andExpect(status().isNotFound());
        mvc.perform(get("/assets/missing.js")).andExpect(status().isNotFound());
    }
}
