package com.example.rest_api.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class RequestLoggingFilter extends OncePerRequestFilter {

    private static final Logger logger = LoggerFactory.getLogger(RequestLoggingFilter.class);

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        long startTime = System.currentTimeMillis();

        logger.info(
                "Request started | method={} | uri={} | correlationId={}",
                request.getMethod(),
                request.getRequestURI(),
                request.getAttribute("correlationId"));

        try {
            filterChain.doFilter(request, response);
        } finally {

            long duration = System.currentTimeMillis() - startTime;

            logger.info(
                    "Request completed | method={} | uri={} | status={} | duration={}ms | correlationId={}",
                    request.getMethod(),
                    request.getRequestURI(),
                    response.getStatus(),
                    duration,
                    request.getAttribute("correlationId"));
        }
    }
}