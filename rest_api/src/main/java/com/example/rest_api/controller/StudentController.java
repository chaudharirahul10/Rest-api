package com.example.rest_api.controller;

import com.example.rest_api.dto.StudentRequest;
import com.example.rest_api.model.Student;
import com.example.rest_api.service.StudentService;
import com.example.rest_api.response.ApiResponse;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

        private final StudentService studentService;

        public StudentController(StudentService studentService) {
                this.studentService = studentService;
        }

        // CREATE
        @PostMapping
        public ResponseEntity<ApiResponse<Student>> createStudent(
                        @Valid @RequestBody StudentRequest request) {

                Student student = new Student(
                                request.getName(),
                                request.getEmail(),
                                request.getAge());

                return ResponseEntity.ok(
                                new ApiResponse<>(
                                                true,
                                                "Student created successfully",
                                                studentService.createStudent(student)));
        }

        // GET ALL
        @GetMapping
        public ResponseEntity<ApiResponse<List<Student>>> getAllStudents() {

                return ResponseEntity.ok(
                                new ApiResponse<>(
                                                true,
                                                "Students fetched successfully",
                                                studentService.getAllStudents()));
        }

        // GET BY ID
        @GetMapping("/{id}")
        public ResponseEntity<ApiResponse<Student>> getStudentById(
                        @PathVariable String id) {

                return ResponseEntity.ok(
                                new ApiResponse<>(
                                                true,
                                                "Student fetched successfully",
                                                studentService.getStudentById(id)));
        }

        // UPDATE
        @PutMapping("/{id}")
        public ResponseEntity<ApiResponse<Student>> updateStudent(
                        @PathVariable String id,
                        @Valid @RequestBody StudentRequest request) {

                Student student = new Student(
                                request.getName(),
                                request.getEmail(),
                                request.getAge());

                return ResponseEntity.ok(
                                new ApiResponse<>(
                                                true,
                                                "Student updated successfully",
                                                studentService.updateStudent(id, student)));
        }

        // DELETE
        @DeleteMapping("/{id}")
        public ResponseEntity<ApiResponse<Void>> deleteStudent(
                        @PathVariable String id) {

                studentService.deleteStudent(id);

                return ResponseEntity.ok(
                                new ApiResponse<>(
                                                true,
                                                "Student deleted successfully",
                                                null));
        }
}