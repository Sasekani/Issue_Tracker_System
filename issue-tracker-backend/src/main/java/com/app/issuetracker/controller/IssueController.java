package com.app.issuetracker.controller;

import com.app.issuetracker.model.Issue;
import com.app.issuetracker.service.IssueService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class IssueController {

    private final IssueService issueService;

    public IssueController(IssueService issueService) {
        this.issueService = issueService;
    }

    @PostMapping("/issues")
    public Issue save(@RequestBody Issue issue) {
        return issueService.createIssue(issue);
    }

    @GetMapping("/issues")
    public List<Issue> listIssues(){
        return issueService.getAllIssues();
    }

    @PutMapping("/issues/{id}/status")
    public Issue updateStatus(@PathVariable Long id, @RequestParam Issue.Status status) {
        return issueService.updateStatus(id, status);
    }
}